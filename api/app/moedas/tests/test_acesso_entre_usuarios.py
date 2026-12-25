from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from moedas.models import Categoria, ContaBancaria, Despesa, Receita

URL_DESPESAS = reverse("despesas-list")
URL_RECEITAS = reverse("receitas-list")
URL_CATEGORIAS = reverse("categorias-list")
URL_CATEGORIA_TDES = reverse("categorias-detail", args=["TDES"])


class AcessoEntreUsuariosTest(APITestCase):
    """Um usuário não usa contas de outro nem altera as categorias base."""

    def setUp(self) -> None:
        """Cria dois usuários, com uma conta cada, e autentica o primeiro."""
        self.ana = User.objects.create_user("ana")
        self.beto = User.objects.create_user("beto")
        self.conta_da_ana = ContaBancaria.objects.create(user=self.ana, apelido="Conta da Ana")
        self.conta_do_beto = ContaBancaria.objects.create(user=self.beto, apelido="Conta do Beto")
        for sigla, tipo in (("TDES", "D"), ("TREC", "R")):
            Categoria.objects.create(sigla=sigla, nome=sigla, is_base=True, tipo=tipo)
        self.client.force_authenticate(self.ana)

    def _despesa(self, conta: ContaBancaria) -> dict:
        return {
            "descricao": "Mercado",
            "valor": "10.00",
            "data": "2026-12-01",
            "categoria": "TDES",
            "conta_bancaria_id": conta.pk,
            "forma_pagamento": "pix",
        }

    def test_cria_despesa_na_propria_conta(self) -> None:
        """A conta do próprio usuário continua aceita."""
        resp = self.client.post(URL_DESPESAS, self._despesa(self.conta_da_ana), format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED, resp.data)

    def test_recusa_despesa_na_conta_de_outro(self) -> None:
        """A conta de outro usuário é recusada sem revelar os dados dela."""
        resp = self.client.post(URL_DESPESAS, self._despesa(self.conta_do_beto), format="json")
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertNotIn("Conta do Beto", str(resp.data))
        self.assertFalse(Despesa.objects.exists())

    def test_recusa_receita_na_conta_de_outro(self) -> None:
        """Receitas seguem a mesma regra das despesas."""
        dados = {**self._despesa(self.conta_do_beto), "categoria": "TREC"}
        resp = self.client.post(URL_RECEITAS, dados, format="json")
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(Receita.objects.exists())

    def test_recusa_mover_despesa_para_conta_de_outro(self) -> None:
        """Editar uma despesa também não aceita a conta de outro usuário."""
        criada = self.client.post(URL_DESPESAS, self._despesa(self.conta_da_ana), format="json")
        resp = self.client.patch(
            reverse("despesas-detail", args=[criada.data["id"]]),
            {"conta_bancaria_id": self.conta_do_beto.pk},
            format="json",
        )
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST)

    def test_categorias_sao_somente_leitura(self) -> None:
        """Listar funciona; criar, editar e apagar não."""
        self.assertEqual(self.client.get(URL_CATEGORIAS).status_code, status.HTTP_200_OK)
        for resp in (
            self.client.post(URL_CATEGORIAS, {"sigla": "X", "nome": "X"}, format="json"),
            self.client.patch(URL_CATEGORIA_TDES, {"nome": "Outro"}, format="json"),
            self.client.delete(URL_CATEGORIA_TDES),
        ):
            self.assertEqual(resp.status_code, status.HTTP_405_METHOD_NOT_ALLOWED)
        self.assertTrue(Categoria.objects.filter(sigla="TDES", nome="TDES").exists())
