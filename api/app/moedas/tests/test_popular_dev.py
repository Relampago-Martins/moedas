"""Dados de teste do banco de dev (comando popular_dev)."""

import os
from decimal import Decimal
from io import StringIO
from unittest import mock

from django.contrib.auth.models import User
from django.core.management import CommandError, call_command
from django.db import connection
from django.urls import reverse
from django.utils import timezone
from rest_framework.test import APITestCase

SENHA = "senha-de-teste-123"


def popular(nome_banco: str = "moedas_dev", senha: str = SENHA) -> str:
    """Roda o popular_dev como se o banco tivesse esse nome."""
    saida = StringIO()
    with (
        mock.patch.dict(connection.settings_dict, {"NAME": nome_banco}),
        mock.patch.dict(os.environ, {"DEV_TESTE_SENHA": senha}),
    ):
        call_command("popular_dev", stdout=saida)
    return saida.getvalue()


class PopularDevTests(APITestCase):
    """Dados de teste do banco de dev."""

    def entrar(self) -> None:
        """Loga como o usuário de teste pela API, como o front faz."""
        resp = self.client.post(
            reverse("rest_login"),
            {"username": "teste", "password": SENHA},
            format="json",
        )
        self.assertEqual(resp.status_code, 200, resp.data)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {resp.data['key']}")

    def test_usuario_de_teste_entra_e_ve_conta_movimentacoes_e_orcamento(self) -> None:
        """O usuário de teste entra com a senha do ambiente e já tem dados nas telas."""
        popular()
        self.entrar()

        contas = self.client.get(reverse("contas-bancarias-list")).data
        self.assertEqual([conta["apelido"] for conta in contas], ["Conta corrente"])

        movimentacoes = self.client.get(reverse("movimentacoes-list")).data
        self.assertTrue(movimentacoes)

        mes = f"{timezone.localdate():%Y-%m}"
        resp = self.client.get(reverse("orcamentos-do-mes"), {"mes": mes})
        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertEqual(resp.data["orcamento"]["limite_gastos"], Decimal("3500.00"))

    def test_segunda_vez_nao_duplica(self) -> None:
        """Rodar de novo, a cada início do api-dev, não duplica nada."""
        popular()
        saida = popular()

        self.assertIn("já existe", saida)
        self.assertEqual(User.objects.filter(username="teste").count(), 1)

    def test_recusa_banco_que_nao_e_de_dev(self) -> None:
        """Nunca popula um banco cujo nome não termina em _dev, como o de produção."""
        with self.assertRaises(CommandError):  # noqa: PT027
            popular(nome_banco="moedas")
        self.assertFalse(User.objects.filter(username="teste").exists())

    def test_exige_senha_no_ambiente(self) -> None:
        """Sem DEV_TESTE_SENHA não cria o usuário, para a senha nunca ficar no código."""
        with self.assertRaises(CommandError):  # noqa: PT027
            popular(senha="")
        self.assertFalse(User.objects.filter(username="teste").exists())
