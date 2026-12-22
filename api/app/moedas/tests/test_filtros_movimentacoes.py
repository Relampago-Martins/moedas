from datetime import date
from decimal import Decimal

from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Categoria, Despesa, Receita

URL = reverse("movimentacoes-list")
DEZEMBRO = {"periodo_after": "2026-12-01", "periodo_before": "2026-12-31"}


class FiltrosMovimentacoesTests(APITestCase):
    """Busca na descrição e filtro por várias categorias na lista de movimentações."""

    def setUp(self) -> None:
        """Loga um usuário e cria movimentações de dezembro."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)
        self.lazer = Categoria.objects.create(sigla="LAZ", nome="Lazer", is_base=True)
        self.mercado = Categoria.objects.create(sigla="MERC", nome="Mercado", is_base=True)
        self.salario = Categoria.objects.create(sigla="SAL", nome="Salário", tipo="R", is_base=True)
        self.gastar("Café da manhã", self.mercado)
        self.gastar("CAFETERIA central", self.lazer)
        self.gastar("Cinema", self.lazer)
        self.gastar("100% feira", self.mercado)
        Receita.objects.create(
            user=self.user,
            descricao="Salário",
            valor=Decimal(5000),
            data=date(2026, 12, 5),
            categoria=self.salario,
        )

    def gastar(self, descricao: str, categoria: Categoria, user: User | None = None) -> None:
        """Registra uma Despesa em dezembro."""
        Despesa.objects.create(
            user=user or self.user,
            descricao=descricao,
            valor=Decimal(10),
            data=date(2026, 12, 10),
            categoria=categoria,
            forma_pagamento="pix",
        )

    def descricoes(self, **params: str) -> set[str]:
        """Descrições retornadas pela lista com os filtros dados."""
        resp = self.client.get(URL, {**DEZEMBRO, **params})
        self.assertEqual(resp.status_code, 200)
        return {item["descricao"] for item in resp.data["results"]}

    def test_busca_ignora_acento_e_maiuscula(self) -> None:
        """'cafe' acha 'Café' e 'CAFETERIA'."""
        self.assertEqual(self.descricoes(busca="cafe"), {"Café da manhã", "CAFETERIA central"})

    def test_busca_com_acento_acha_sem_acento(self) -> None:
        """'CAFÉ' acha os dois do mesmo jeito."""
        self.assertEqual(self.descricoes(busca="CAFÉ"), {"Café da manhã", "CAFETERIA central"})

    def test_busca_trata_curinga_como_texto(self) -> None:
        """'%' não vira curinga do LIKE."""
        self.assertEqual(self.descricoes(busca="0%"), {"100% feira"})

    def test_busca_nao_mostra_de_outro_usuario(self) -> None:
        """Só aparecem movimentações do usuário logado."""
        outro = User.objects.create_user("bia")
        self.gastar("Café do outro", self.mercado, user=outro)
        self.assertNotIn("Café do outro", self.descricoes(busca="cafe"))

    def test_varias_categorias(self) -> None:
        """'LAZ,SAL' traz lazer e salário, sem mercado."""
        self.assertEqual(
            self.descricoes(categorias="LAZ,SAL"),
            {"CAFETERIA central", "Cinema", "Salário"},
        )

    def test_categorias_busca_e_tipo_juntos(self) -> None:
        """Os filtros se somam."""
        self.assertEqual(
            self.descricoes(categorias="LAZ,MERC", busca="cafe", tipo="D"),
            {"Café da manhã", "CAFETERIA central"},
        )
        self.assertEqual(self.descricoes(categorias="LAZ", tipo="R"), set())
