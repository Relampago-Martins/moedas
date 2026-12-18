from datetime import date
from decimal import Decimal

from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Despesa, Receita

URL = reverse("orcamentos-list")
URL_DO_MES = reverse("orcamentos-do-mes")


class OrcamentoDoMesTests(APITestCase):
    """Orçamento do mês: um por usuário por mês, Limite de gastos em R$."""

    def setUp(self) -> None:
        """Loga um usuário."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)

    def gastar(self, valor: str, data: date, user: User | None = None) -> None:
        """Registra uma Despesa sem categoria."""
        Despesa.objects.create(
            user=user or self.user,
            descricao="Despesa",
            valor=Decimal(valor),
            data=data,
            forma_pagamento="pix",
        )

    def definir(self, mes: str, limite: str) -> dict:
        """Cria o Orçamento de um mês pela API."""
        resp = self.client.post(URL, {"mes": mes, "limite_gastos": limite}, format="json")
        self.assertEqual(resp.status_code, 201, resp.data)
        return resp.data

    def do_mes(self, mes: str) -> dict | None:
        """Abre um mês na tela de orçamento."""
        resp = self.client.get(URL_DO_MES, {"mes": mes})
        self.assertEqual(resp.status_code, 200, resp.data)
        return resp.data["orcamento"]

    def test_definir_orcamento_e_abrir_o_mes(self) -> None:
        """O Orçamento definido aparece ao abrir o mês."""
        self.definir("2026-12", "1500.00")

        orcamento = self.do_mes("2026-12")

        self.assertEqual(orcamento["mes"], "2026-12")
        self.assertEqual(orcamento["limite_gastos"], Decimal("1500.00"))

    def test_mes_sem_orcamento_anterior_fica_vazio(self) -> None:
        """Sem Orçamento anterior, a tela mostra o estado vazio."""
        self.definir("2026-12", "1500.00")

        self.assertIsNone(self.do_mes("2026-11"))

    def test_abrir_mes_copia_o_orcamento_mais_recente_anterior(self) -> None:
        """Abrir um mês sem Orçamento copia o mais recente anterior, também no futuro."""
        self.definir("2026-01", "900.00")
        self.definir("2026-03", "1200.00")

        self.assertEqual(self.do_mes("2026-06")["limite_gastos"], Decimal("1200.00"))
        self.assertEqual(self.do_mes("2026-02")["limite_gastos"], Decimal("900.00"))
        self.assertEqual(self.do_mes("2027-01")["limite_gastos"], Decimal("1200.00"))

    def test_total_gasto_soma_as_despesas_do_mes(self) -> None:
        """Total gasto soma só Despesas do mês, com ou sem categoria, do usuário logado."""
        self.definir("2026-12", "1000.00")
        self.gastar("100.50", date(2026, 12, 1))
        self.gastar("49.50", date(2026, 12, 31))
        self.gastar("999.00", date(2026, 11, 30))
        self.gastar("999.00", date(2027, 1, 1))
        self.gastar("999.00", date(2026, 12, 15), user=User.objects.create_user("bia"))
        Receita.objects.create(
            user=self.user,
            descricao="Salário",
            valor=Decimal("5000.00"),
            data=date(2026, 12, 5),
        )

        orcamento = self.do_mes("2026-12")

        self.assertEqual(orcamento["total_gasto"], Decimal("150.00"))

    def test_situacao_do_limite_de_gastos(self) -> None:
        """Dentro abaixo de 80%, Atenção de 80% a 100%, Passou acima de 100%."""
        casos = [
            (1, "799.99", "dentro", "200.01"),
            (2, "800.00", "atencao", "200.00"),
            (3, "1000.00", "atencao", "0.00"),
            (4, "1000.01", "passou", "-0.01"),
        ]
        for mes, gasto, situacao, restam in casos:
            with self.subTest(gasto=gasto):
                self.definir(f"2026-{mes:02}", "1000.00")
                self.gastar(gasto, date(2026, mes, 10))

                orcamento = self.do_mes(f"2026-{mes:02}")

                self.assertEqual(orcamento["situacao"], situacao)
                self.assertEqual(orcamento["restam"], Decimal(restam))

    def test_limite_de_gastos_obrigatorio_e_maior_que_zero(self) -> None:
        """O Limite de gastos é obrigatório e maior que zero."""
        for body in [{"mes": "2026-12"}, {"mes": "2026-12", "limite_gastos": "0.00"}]:
            with self.subTest(body=body):
                resp = self.client.post(URL, body, format="json")

                self.assertEqual(resp.status_code, 400)
                self.assertIn("limite_gastos", resp.data)

    def test_mes_invalido(self) -> None:
        """O mês precisa vir no formato AAAA-MM."""
        resp = self.client.post(URL, {"mes": "12/2026", "limite_gastos": "10"}, format="json")
        self.assertEqual(resp.status_code, 400)
        self.assertIn("mes", resp.data)

        self.assertEqual(self.client.get(URL_DO_MES, {"mes": "dezembro"}).status_code, 400)
        self.assertEqual(self.client.get(URL_DO_MES).status_code, 400)

    def test_no_maximo_um_orcamento_por_mes(self) -> None:
        """Não dá para criar um segundo Orçamento no mesmo mês."""
        self.definir("2026-12", "1000.00")

        resp = self.client.post(URL, {"mes": "2026-12", "limite_gastos": "5"}, format="json")

        self.assertEqual(resp.status_code, 400)
        self.assertEqual(self.do_mes("2026-12")["limite_gastos"], Decimal("1000.00"))

    def test_outro_usuario_pode_ter_orcamento_no_mesmo_mes(self) -> None:
        """Cada usuário tem o seu Orçamento do mês."""
        self.definir("2026-12", "1000.00")
        self.client.force_authenticate(User.objects.create_user("bia"))

        self.assertIsNone(self.do_mes("2026-12"))
        self.definir("2026-12", "300.00")
        self.assertEqual(self.do_mes("2026-12")["limite_gastos"], Decimal("300.00"))

    def test_editar_um_mes_nao_altera_outro(self) -> None:
        """Editar o Limite de gastos de um mês, mesmo passado, não mexe nos outros."""
        novembro = self.definir("2026-11", "1000.00")
        self.do_mes("2026-12")

        resp = self.client.patch(
            reverse("orcamentos-detail", args=[novembro["id"]]),
            {"limite_gastos": "750.00"},
            format="json",
        )

        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertEqual(self.do_mes("2026-11")["limite_gastos"], Decimal("750.00"))
        self.assertEqual(self.do_mes("2026-12")["limite_gastos"], Decimal("1000.00"))

    def test_mes_do_orcamento_nao_muda(self) -> None:
        """Editar não move o Orçamento para outro mês."""
        orcamento = self.definir("2026-11", "1000.00")

        resp = self.client.patch(
            reverse("orcamentos-detail", args=[orcamento["id"]]),
            {"mes": "2026-10"},
            format="json",
        )

        self.assertEqual(resp.status_code, 400)
        self.assertIsNone(self.do_mes("2026-10"))

    def test_nao_existe_apagar_o_orcamento_do_mes(self) -> None:
        """O Orçamento do mês não pode ser apagado."""
        orcamento = self.definir("2026-12", "1000.00")

        resp = self.client.delete(reverse("orcamentos-detail", args=[orcamento["id"]]))

        self.assertEqual(resp.status_code, 405)

    def test_nao_edita_orcamento_de_outro_usuario(self) -> None:
        """O Orçamento de outro usuário não aparece nem pode ser editado."""
        orcamento = self.definir("2026-12", "1000.00")
        self.client.force_authenticate(User.objects.create_user("bia"))

        resp = self.client.patch(
            reverse("orcamentos-detail", args=[orcamento["id"]]),
            {"limite_gastos": "1.00"},
            format="json",
        )

        self.assertEqual(resp.status_code, 404)
