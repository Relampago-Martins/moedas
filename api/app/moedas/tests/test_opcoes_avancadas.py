from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Banco, Categoria, ContaBancaria


class OpcoesAvancadasTests(APITestCase):
    """Observação e pago, os campos das Opções avançadas do cadastro."""

    def setUp(self) -> None:
        """Loga um usuário com uma conta e categorias de despesa e receita."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)
        Categoria.objects.create(sigla="MERC", nome="Mercado", is_base=True)
        Categoria.objects.create(sigla="SAL", nome="Salário", tipo="R", is_base=True)
        banco = Banco.objects.create(nome="Banco X", ispb="00000000")
        self.conta = ContaBancaria.objects.create(
            user=self.user,
            banco=banco,
            apelido="Corrente",
            saldo=0,
        )

    def despesa(self, **extra: object) -> dict:
        """Dados mínimos de uma despesa, como o front manda."""
        return {
            "descricao": "Feira",
            "valor": "10.00",
            "categoria": "MERC",
            "forma_pagamento": "pix",
            "conta_bancaria_id": self.conta.id,
            **extra,
        }

    def test_despesa_sem_opcoes_avancadas_nasce_paga_e_sem_observacao(self) -> None:
        """Quem não abre as Opções avançadas tem o comportamento de sempre."""
        resp = self.client.post(reverse("despesas-list"), self.despesa(), format="json")
        self.assertEqual(resp.status_code, 201, resp.data)
        self.assertTrue(resp.data["pago"])
        self.assertEqual(resp.data["observacao"], "")

    def test_despesa_guarda_observacao_e_nao_pago(self) -> None:
        """Os dois campos são salvos e voltam no detalhe."""
        dados = self.despesa(observacao="Dividido com a Bia", pago=False)
        resp = self.client.post(reverse("despesas-list"), dados, format="json")
        self.assertEqual(resp.status_code, 201, resp.data)
        detalhe = self.client.get(reverse("despesas-detail", args=[resp.data["id"]])).data
        self.assertEqual(detalhe["observacao"], "Dividido com a Bia")
        self.assertFalse(detalhe["pago"])

    def test_editar_marca_como_pago(self) -> None:
        """PATCH com pago=True quita uma despesa pendente."""
        criada = self.client.post(reverse("despesas-list"), self.despesa(pago=False), format="json")
        url = reverse("despesas-detail", args=[criada.data["id"]])
        resp = self.client.patch(url, {"pago": True}, format="json")
        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertTrue(resp.data["pago"])

    def test_receita_guarda_observacao(self) -> None:
        """Receita também aceita observação."""
        dados = {
            "descricao": "Salário",
            "valor": "5000.00",
            "categoria": "SAL",
            "conta_bancaria_id": self.conta.id,
            "observacao": "Com bônus de fim de ano",
        }
        resp = self.client.post(reverse("receitas-list"), dados, format="json")
        self.assertEqual(resp.status_code, 201, resp.data)
        self.assertEqual(resp.data["observacao"], "Com bônus de fim de ano")
