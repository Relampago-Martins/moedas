from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Banco, Categoria, ContaBancaria, Despesa, Evento


class EventosTests(APITestCase):
    """Eventos agrupam despesas sem mexer no mês nem no Orçamento."""

    def setUp(self) -> None:
        """Loga um usuário com uma conta e duas categorias de despesa."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)
        self.mercado = Categoria.objects.create(sigla="MERC", nome="Mercado", is_base=True)
        self.lazer = Categoria.objects.create(sigla="LAZ", nome="Lazer", is_base=True)
        banco = Banco.objects.create(nome="Banco X", ispb="00000000")
        self.conta = ContaBancaria.objects.create(
            user=self.user,
            banco=banco,
            apelido="Corrente",
            saldo=0,
        )

    def criar_evento(self, nome: str = "Praia") -> dict:
        """Cria um Evento pela API."""
        resp = self.client.post(reverse("eventos-list"), {"nome": nome}, format="json")
        self.assertEqual(resp.status_code, 201, resp.data)
        return resp.data

    def despesa(self, valor: str, categoria: str = "MERC", **extra: object) -> dict:
        """Cria uma despesa pela API."""
        dados = {
            "descricao": "Gasto",
            "valor": valor,
            "categoria": categoria,
            "forma_pagamento": "pix",
            "conta_bancaria_id": self.conta.id,
            **extra,
        }
        resp = self.client.post(reverse("despesas-list"), dados, format="json")
        self.assertEqual(resp.status_code, 201, resp.data)
        return resp.data

    def test_evento_nasce_acontecendo_e_vazio(self) -> None:
        """Um Evento novo começa acontecendo agora, sem despesas nem integrantes."""
        evento = self.criar_evento()
        self.assertEqual(evento["status"], "acontecendo")
        self.assertEqual(evento["total"], 0)
        self.assertEqual(evento["integrantes"], [])

    def test_despesa_com_evento_soma_no_total_e_por_categoria(self) -> None:
        """O Evento soma as despesas dele, total e por categoria."""
        evento = self.criar_evento()
        self.despesa("100.00", evento=evento["id"])
        self.despesa("50.00", categoria="LAZ", evento=evento["id"])
        self.despesa("30.00", evento=evento["id"])
        self.despesa("999.00")
        detalhe = self.client.get(reverse("eventos-detail", args=[evento["id"]])).data
        self.assertEqual(detalhe["total"], 180)
        self.assertEqual(detalhe["quantidade_despesas"], 3)
        siglas = [linha["categoria"]["sigla"] for linha in detalhe["por_categoria"]]
        self.assertEqual(siglas, ["MERC", "LAZ"])
        self.assertEqual(detalhe["por_categoria"][0]["total"], 130)

    def test_despesa_mostra_e_tira_o_evento(self) -> None:
        """A despesa devolve o Evento e sai dele com evento nulo."""
        evento = self.criar_evento()
        criada = self.despesa("10.00", evento=evento["id"])
        self.assertEqual(criada["evento"]["nome"], "Praia")
        url = reverse("despesas-detail", args=[criada["id"]])
        resp = self.client.patch(url, {"evento": None}, format="json")
        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertIsNone(resp.data["evento"])

    def test_filtrar_despesas_do_evento(self) -> None:
        """?evento= lista só as despesas do Evento; ?sem_evento=true as soltas."""
        evento = self.criar_evento()
        self.despesa("10.00", evento=evento["id"])
        self.despesa("20.00")
        do_evento = self.client.get(reverse("despesas-list"), {"evento": evento["id"]}).data
        soltas = self.client.get(reverse("despesas-list"), {"sem_evento": "true"}).data
        self.assertEqual(len(do_evento), 1)
        self.assertEqual(len(soltas), 1)

    def test_adicionar_despesas_existentes(self) -> None:
        """Despesas já cadastradas entram no Evento pela tela dele."""
        evento = self.criar_evento()
        a = self.despesa("10.00")
        b = self.despesa("15.00")
        url = reverse("eventos-adicionar-despesas", args=[evento["id"]])
        resp = self.client.post(url, {"despesas": [a["id"], b["id"]]}, format="json")
        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertEqual(resp.data["total"], 25)

    def test_integrantes(self) -> None:
        """Integrantes têm nome e um dos avatares, e aparecem no Evento."""
        evento = self.criar_evento()
        url = reverse("integrantes-list")
        resp = self.client.post(url, {"evento": evento["id"], "nome": " Bia ", "avatar": 3})
        self.assertEqual(resp.status_code, 201, resp.data)
        invalido = self.client.post(url, {"evento": evento["id"], "nome": "Leo", "avatar": 9})
        self.assertEqual(invalido.status_code, 400)
        detalhe = self.client.get(reverse("eventos-detail", args=[evento["id"]])).data
        self.assertEqual(
            detalhe["integrantes"],
            [{"id": resp.data["id"], "nome": "Bia", "avatar": 3}],
        )

    def test_encerrado_sai_do_filtro_acontecendo(self) -> None:
        """?status=acontecendo é a lista do formulário de despesa."""
        evento = self.criar_evento()
        self.criar_evento("Serra")
        url = reverse("eventos-detail", args=[evento["id"]])
        self.client.patch(url, {"status": "encerrado"}, format="json")
        abertos = self.client.get(reverse("eventos-list"), {"status": "acontecendo"}).data
        self.assertEqual([e["nome"] for e in abertos], ["Serra"])

    def test_apagar_evento_mantem_as_despesas(self) -> None:
        """Apagar o Evento só desagrupa as despesas."""
        evento = self.criar_evento()
        criada = self.despesa("10.00", evento=evento["id"])
        self.client.delete(reverse("eventos-detail", args=[evento["id"]]))
        self.assertIsNone(Despesa.objects.get(pk=criada["id"]).evento)

    def test_nao_acessa_evento_de_outro_usuario(self) -> None:
        """Eventos, integrantes e vínculos ficam presos ao dono."""
        outro = User.objects.create_user("leo")
        alheio = Evento.objects.create(user=outro, nome="Do Leo")
        self.assertEqual(
            self.client.get(reverse("eventos-detail", args=[alheio.id])).status_code,
            404,
        )
        resp = self.client.post(
            reverse("integrantes-list"),
            {"evento": alheio.id, "nome": "X"},
        )
        self.assertEqual(resp.status_code, 400)
        dados = {
            "descricao": "Gasto",
            "valor": "1.00",
            "categoria": "MERC",
            "forma_pagamento": "pix",
            "conta_bancaria_id": self.conta.id,
            "evento": alheio.id,
        }
        self.assertEqual(self.client.post(reverse("despesas-list"), dados).status_code, 400)
        despesa_do_leo = Despesa.objects.create(
            user=outro,
            descricao="Do Leo",
            valor=5,
            categoria=self.mercado,
            forma_pagamento="pix",
        )
        evento = self.criar_evento()
        url = reverse("eventos-adicionar-despesas", args=[evento["id"]])
        resp = self.client.post(url, {"despesas": [despesa_do_leo.id]}, format="json")
        self.assertEqual(resp.data["total"], 0)
