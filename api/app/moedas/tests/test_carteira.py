from datetime import date, timedelta
from decimal import Decimal

from django.conf import settings
from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Despesa, Receita
from moedas.models.orcamento import mes_atual

URL = reverse("carteira")
URL_ORCAMENTOS = reverse("orcamentos-list")
URL_DO_MES = reverse("orcamentos-do-mes")
URL_ENDPOINT_ANTIGO = f"/{settings.ROOT_URL}orcamento/"


class CarteiraOrcamentoTests(APITestCase):
    """O dashboard lê o Orçamento do mês atual pela carteira."""

    def setUp(self) -> None:
        """Loga um usuário."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)

    def gastar(self, valor: str, data: date) -> None:
        """Registra uma Despesa sem categoria."""
        Despesa.objects.create(
            user=self.user,
            descricao="Despesa",
            valor=Decimal(valor),
            data=data,
            forma_pagamento="pix",
        )

    def definir(self, mes: date, limite: str) -> None:
        """Cria o Orçamento de um mês pela API."""
        body = {"mes": f"{mes:%Y-%m}", "limite_gastos": limite}
        resp = self.client.post(URL_ORCAMENTOS, body, format="json")
        self.assertEqual(resp.status_code, 201, resp.data)

    def orcamento_da_carteira(self) -> dict | None:
        """Orçamento que a carteira devolve para o card do dashboard."""
        resp = self.client.get(URL)
        self.assertEqual(resp.status_code, 200)
        return resp.data["orcamento"]

    def test_mostra_os_mesmos_numeros_da_tela_de_orcamento(self) -> None:
        """O card mostra Total gasto, Limite de gastos, Restam e Situação do mês atual."""
        self.definir(mes_atual(), "1000.00")
        self.gastar("850.00", mes_atual())

        orcamento = self.orcamento_da_carteira()

        self.assertEqual(orcamento["limite_gastos"], Decimal("1000.00"))
        self.assertEqual(orcamento["total_gasto"], Decimal("850.00"))
        self.assertEqual(orcamento["restam"], Decimal("150.00"))
        self.assertEqual(orcamento["situacao"], "atencao")
        tela = self.client.get(URL_DO_MES, {"mes": f"{mes_atual():%Y-%m}"}).data["orcamento"]
        self.assertEqual(orcamento, tela)

    def test_sem_orcamento_no_mes_atual_nao_cria_nada(self) -> None:
        """Com Orçamento só no mês anterior, o card fica "não configurado" e nada é criado."""
        mes_anterior = (mes_atual() - timedelta(days=1)).replace(day=1)
        self.definir(mes_anterior, "1000.00")

        self.assertIsNone(self.orcamento_da_carteira())
        self.assertEqual(self.user.orcamentos.count(), 1)

    def test_nao_expoe_o_calculo_antigo(self) -> None:
        """Saem o percentual despesas ÷ receitas e a mensagem de desempenho."""
        self.definir(mes_atual(), "1000.00")

        orcamento = self.orcamento_da_carteira()

        self.assertNotIn("percentual_gastos", orcamento)
        self.assertNotIn("mensagem", orcamento)

    def test_endpoint_antigo_foi_removido(self) -> None:
        """O endpoint do modelo antigo em % não existe mais."""
        resp = self.client.get(URL_ENDPOINT_ANTIGO)
        self.assertEqual(resp.status_code, 404)


class CarteiraSemPeriodoTests(APITestCase):
    """Sem período, os totais da carteira são só do mês atual."""

    def setUp(self) -> None:
        """Loga um usuário."""
        self.user = User.objects.create_user("bia")
        self.client.force_authenticate(self.user)

    def movimentar(self, tipo: str, valor: str, data: date) -> None:
        """Registra uma Despesa ("D") ou Receita ("R")."""
        modelo = Despesa if tipo == "D" else Receita
        extra = {"forma_pagamento": "pix"} if tipo == "D" else {}
        modelo.objects.create(
            user=self.user,
            descricao="Movimentação",
            valor=Decimal(valor),
            data=data,
            **extra,
        )

    def carteira(self) -> dict:
        """Carteira pedida sem período."""
        resp = self.client.get(URL)
        self.assertEqual(resp.status_code, 200)
        return resp.data

    def test_totais_ignoram_meses_anteriores(self) -> None:
        """Movimentações do mês anterior e do ano passado ficam fora dos totais."""
        mes_anterior = mes_atual() - timedelta(days=1)
        ano_passado = mes_atual().replace(year=mes_atual().year - 1)
        self.movimentar("D", "100.00", mes_atual())
        self.movimentar("D", "40.00", mes_anterior)
        self.movimentar("D", "25.00", ano_passado)
        self.movimentar("R", "500.00", mes_atual())
        self.movimentar("R", "300.00", mes_anterior)

        carteira = self.carteira()

        self.assertEqual(carteira["total_despesas"], Decimal("100.00"))
        self.assertEqual(carteira["total_receitas"], Decimal("500.00"))
        self.assertEqual(carteira["economia"], Decimal("400.00"))

    def test_saldo_continua_acumulando_meses_anteriores(self) -> None:
        """O saldo segue somando tudo até o mês atual, inclusive meses de anos passados."""
        mes_seguinte_ano_passado = (mes_atual() + timedelta(days=32)).replace(
            day=1,
            year=mes_atual().year - 1,
        )
        self.movimentar("R", "500.00", mes_atual())
        self.movimentar("D", "40.00", mes_atual() - timedelta(days=1))
        self.movimentar("R", "60.00", mes_seguinte_ano_passado)

        self.assertEqual(self.carteira()["saldo"], Decimal("520.00"))
