from datetime import date
from decimal import Decimal

from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Categoria, Despesa

URL = reverse("orcamentos-list")
URL_DO_MES = reverse("orcamentos-do-mes")


class LimitesPorCategoriaTests(APITestCase):
    """Limites por categoria do Orçamento do mês, em R$."""

    def setUp(self) -> None:
        """Loga um usuário e cria categorias base de despesa."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)
        self.mercado = Categoria.objects.create(sigla="MERC", nome="Mercado", is_base=True)
        self.lazer = Categoria.objects.create(sigla="LAZ", nome="Lazer", is_base=True)

    def gastar(self, valor: str, data: date, categoria: Categoria | None) -> None:
        """Registra uma Despesa."""
        Despesa.objects.create(
            user=self.user,
            descricao="Despesa",
            valor=Decimal(valor),
            data=data,
            categoria=categoria,
            forma_pagamento="pix",
        )

    def definir(self, mes: str, limites: dict[str, str], limite_gastos: str = "2000.00") -> dict:
        """Cria o Orçamento de um mês com Limites por categoria."""
        resp = self.client.post(
            URL,
            {
                "mes": mes,
                "limite_gastos": limite_gastos,
                "limites_categoria": [
                    {"categoria": sigla, "limite": limite} for sigla, limite in limites.items()
                ],
            },
            format="json",
        )
        self.assertEqual(resp.status_code, 201, resp.data)
        return resp.data

    def editar(self, orcamento_id: int, limites: dict[str, str]) -> dict:
        """Troca os Limites por categoria de um Orçamento."""
        return self.client.patch(
            reverse("orcamentos-detail", args=[orcamento_id]),
            {
                "limites_categoria": [
                    {"categoria": sigla, "limite": limite} for sigla, limite in limites.items()
                ],
            },
            format="json",
        )

    def limites(self, mes: str) -> list[dict]:
        """Cards de Limite por categoria ao abrir o mês."""
        resp = self.client.get(URL_DO_MES, {"mes": mes})
        self.assertEqual(resp.status_code, 200, resp.data)
        return resp.data["orcamento"]["limites_categoria"]

    def test_card_mostra_gasto_da_categoria_no_mes(self) -> None:
        """O card traz o gasto real da categoria no mês, o limite e quanto resta."""
        self.definir("2026-12", {"MERC": "500.00"})
        self.gastar("120.00", date(2026, 12, 1), self.mercado)
        self.gastar("30.00", date(2026, 12, 31), self.mercado)
        self.gastar("999.00", date(2026, 11, 30), self.mercado)
        self.gastar("999.00", date(2026, 12, 10), self.lazer)
        self.gastar("999.00", date(2026, 12, 10), None)

        [card] = self.limites("2026-12")

        self.assertEqual(card["categoria"]["sigla"], "MERC")
        self.assertEqual(card["categoria"]["nome"], "Mercado")
        self.assertEqual(card["limite"], Decimal("500.00"))
        self.assertEqual(card["gasto"], Decimal("150.00"))
        self.assertEqual(card["restam"], Decimal("350.00"))
        self.assertEqual(card["situacao"], "dentro")

    def test_situacao_do_limite_da_categoria(self) -> None:
        """Dentro abaixo de 80%, Atenção de 80% a 100%, Passou acima de 100%."""
        casos = [
            (1, "79.99", "dentro", "20.01"),
            (2, "80.00", "atencao", "20.00"),
            (3, "100.00", "atencao", "0.00"),
            (4, "100.01", "passou", "-0.01"),
        ]
        for mes, gasto, situacao, restam in casos:
            with self.subTest(gasto=gasto):
                self.definir(f"2026-{mes:02}", {"MERC": "100.00"})
                self.gastar(gasto, date(2026, mes, 10), self.mercado)

                [card] = self.limites(f"2026-{mes:02}")

                self.assertEqual(card["situacao"], situacao)
                self.assertEqual(card["restam"], Decimal(restam))

    def test_cards_ordenados_pelo_maior_percentual_usado(self) -> None:
        """O card com o maior percentual do limite já usado vem primeiro."""
        Categoria.objects.create(sigla="TRAN", nome="Transporte", is_base=True)
        self.definir("2026-12", {"MERC": "1000.00", "LAZ": "100.00", "TRAN": "200.00"})
        self.gastar("500.00", date(2026, 12, 5), self.mercado)  # 50%
        self.gastar("90.00", date(2026, 12, 5), self.lazer)  # 90%
        # Transporte sem gasto: 0%

        siglas = [card["categoria"]["sigla"] for card in self.limites("2026-12")]

        self.assertEqual(siglas, ["LAZ", "MERC", "TRAN"])

    def test_limite_por_categoria_maior_que_zero(self) -> None:
        """Limite por categoria igual a zero ou negativo é rejeitado."""
        for limite in ["0.00", "-10.00"]:
            with self.subTest(limite=limite):
                resp = self.client.post(
                    URL,
                    {
                        "mes": "2026-12",
                        "limite_gastos": "1000.00",
                        "limites_categoria": [{"categoria": "MERC", "limite": limite}],
                    },
                    format="json",
                )

                self.assertEqual(resp.status_code, 400)
                self.assertIn("limites_categoria", resp.data)

    def test_so_categorias_de_despesa(self) -> None:
        """Categoria de receita, inexistente ou repetida não recebe limite."""
        Categoria.objects.create(sigla="SAL", nome="Salário", is_base=True, tipo="R")
        casos = [
            [{"categoria": "SAL", "limite": "10.00"}],
            [{"categoria": "XXX", "limite": "10.00"}],
            [{"categoria": "MERC", "limite": "10.00"}, {"categoria": "MERC", "limite": "5.00"}],
        ]
        for limites in casos:
            with self.subTest(limites=limites):
                resp = self.client.post(
                    URL,
                    {"mes": "2026-12", "limite_gastos": "1000.00", "limites_categoria": limites},
                    format="json",
                )

                self.assertEqual(resp.status_code, 400)
                self.assertIn("limites_categoria", resp.data)

    def test_soma_acima_do_limite_de_gastos_pode_salvar(self) -> None:
        """A soma dos Limites por categoria pode passar do Limite de gastos."""
        self.definir("2026-12", {"MERC": "800.00", "LAZ": "500.00"}, limite_gastos="1000.00")

        self.assertEqual(len(self.limites("2026-12")), 2)

    def test_alterar_e_remover_limites(self) -> None:
        """Editar troca os limites: o que mudou é alterado, o que ficou de fora sai."""
        orcamento = self.definir("2026-12", {"MERC": "500.00", "LAZ": "100.00"})

        resp = self.editar(orcamento["id"], {"MERC": "650.00"})

        self.assertEqual(resp.status_code, 200, resp.data)
        [card] = self.limites("2026-12")
        self.assertEqual(card["categoria"]["sigla"], "MERC")
        self.assertEqual(card["limite"], Decimal("650.00"))

    def test_editar_so_o_limite_de_gastos_mantem_os_limites_por_categoria(self) -> None:
        """Um PATCH sem `limites_categoria` não mexe nos Limites por categoria."""
        orcamento = self.definir("2026-12", {"MERC": "500.00"})

        resp = self.client.patch(
            reverse("orcamentos-detail", args=[orcamento["id"]]),
            {"limite_gastos": "900.00"},
            format="json",
        )

        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertEqual(len(self.limites("2026-12")), 1)

    def test_mes_novo_copia_os_limites_por_categoria(self) -> None:
        """Um mês criado por cópia traz os mesmos Limites por categoria."""
        self.definir("2026-11", {"MERC": "500.00", "LAZ": "100.00"})

        limites = {card["categoria"]["sigla"]: card["limite"] for card in self.limites("2027-02")}

        self.assertEqual(limites, {"MERC": Decimal("500.00"), "LAZ": Decimal("100.00")})

    def test_editar_limites_de_um_mes_nao_altera_outros(self) -> None:
        """Mudar os limites de um mês não mexe no mês copiado dele nem no anterior."""
        novembro = self.definir("2026-11", {"MERC": "500.00"})
        dezembro = self.client.get(URL_DO_MES, {"mes": "2026-12"}).data["orcamento"]

        self.editar(dezembro["id"], {"LAZ": "80.00"})
        self.editar(novembro["id"], {"MERC": "300.00"})

        [card_nov] = self.limites("2026-11")
        [card_dez] = self.limites("2026-12")
        self.assertEqual((card_nov["categoria"]["sigla"], card_nov["limite"]), ("MERC", 300))
        self.assertEqual((card_dez["categoria"]["sigla"], card_dez["limite"]), ("LAZ", 80))
