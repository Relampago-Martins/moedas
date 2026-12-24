from datetime import date
from decimal import Decimal

from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Categoria, Despesa

URL = reverse("orcamentos-list")
URL_DO_MES = reverse("orcamentos-do-mes")


class SemLimiteTests(APITestCase):
    """Categorias de despesa com Gasto no mês e sem Limite por categoria."""

    def setUp(self) -> None:
        """Loga um usuário e cria categorias base de despesa."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)
        self.mercado = Categoria.objects.create(sigla="MERC", nome="Mercado", is_base=True)
        self.lazer = Categoria.objects.create(sigla="LAZ", nome="Lazer", is_base=True)
        self.saude = Categoria.objects.create(sigla="SAU", nome="Saúde", is_base=True)

    def gastar(
        self,
        valor: str,
        data: date,
        categoria: Categoria | None,
        user: User | None = None,
    ) -> None:
        """Registra uma Despesa."""
        Despesa.objects.create(
            user=user or self.user,
            descricao="Despesa",
            valor=Decimal(valor),
            data=data,
            categoria=categoria,
            forma_pagamento="pix",
        )

    def definir(self, mes: str, limites: dict[str, str]) -> None:
        """Cria o Orçamento de um mês com Limites por categoria."""
        resp = self.client.post(
            URL,
            {
                "mes": mes,
                "limite_gastos": "2000.00",
                "limites_categoria": [
                    {"categoria": sigla, "limite": limite} for sigla, limite in limites.items()
                ],
            },
            format="json",
        )
        self.assertEqual(resp.status_code, 201, resp.data)

    def sem_limite(self, mes: str) -> list[tuple[str, Decimal]]:
        """Pares (sigla, gasto) da lista "Sem limite" ao abrir o mês."""
        resp = self.client.get(URL_DO_MES, {"mes": mes})
        self.assertEqual(resp.status_code, 200, resp.data)
        return [
            (item["categoria"]["sigla"], item["gasto"])
            for item in resp.data["orcamento"]["gastos_sem_limite"]
        ]

    def test_lista_categorias_com_gasto_e_sem_limite(self) -> None:
        """Só entram categorias com gasto no mês e sem limite, do maior gasto ao menor."""
        self.definir("2026-12", {"MERC": "500.00"})
        self.gastar("100.00", date(2026, 12, 3), self.mercado)  # tem limite
        self.gastar("20.00", date(2026, 12, 1), self.lazer)
        self.gastar("15.50", date(2026, 12, 31), self.lazer)
        self.gastar("80.00", date(2026, 12, 10), self.saude)
        self.gastar("999.00", date(2026, 11, 30), self.lazer)  # outro mês
        self.gastar("999.00", date(2026, 12, 10), None)  # sem categoria

        self.assertEqual(
            self.sem_limite("2026-12"),
            [("SAU", Decimal("80.00")), ("LAZ", Decimal("35.50"))],
        )

    def test_so_categorias_que_podem_receber_limite(self) -> None:
        """Categoria fora das base de despesa não entra: o modal não teria o campo dela."""
        receita = Categoria.objects.create(sigla="SAL", nome="Salário", is_base=True, tipo="R")
        propria = Categoria.objects.create(sigla="PROP", nome="Própria", is_base=False)
        self.definir("2026-12", {})
        self.gastar("10.00", date(2026, 12, 3), receita)
        self.gastar("20.00", date(2026, 12, 3), propria)
        self.gastar("30.00", date(2026, 12, 3), self.lazer)

        self.assertEqual(self.sem_limite("2026-12"), [("LAZ", Decimal("30.00"))])

    def test_traz_a_categoria_completa(self) -> None:
        """Cada item traz nome, ícone e cor da categoria para a lista."""
        self.definir("2026-12", {})
        self.gastar("10.00", date(2026, 12, 3), self.lazer)

        resp = self.client.get(URL_DO_MES, {"mes": "2026-12"})

        [item] = resp.data["orcamento"]["gastos_sem_limite"]
        self.assertEqual(item["categoria"]["nome"], "Lazer")
        self.assertIn("icone", item["categoria"])
        self.assertIn("principal", item["categoria"]["cor"])

    def test_ignora_despesas_de_outros_usuarios(self) -> None:
        """Gasto de outro usuário não aparece na lista."""
        outro = User.objects.create_user("bia")
        self.definir("2026-12", {})
        self.gastar("50.00", date(2026, 12, 3), self.lazer, user=outro)

        self.assertEqual(self.sem_limite("2026-12"), [])

    def test_vazia_quando_todas_as_categorias_com_gasto_tem_limite(self) -> None:
        """Sem categorias nessa condição, a lista vem vazia."""
        self.definir("2026-12", {"MERC": "500.00", "LAZ": "100.00"})
        self.gastar("100.00", date(2026, 12, 3), self.mercado)
        self.gastar("10.00", date(2026, 12, 3), self.lazer)

        self.assertEqual(self.sem_limite("2026-12"), [])

    def test_definir_limite_tira_a_categoria_da_lista(self) -> None:
        """Ao ganhar um Limite por categoria, ela sai da lista e vira card."""
        self.definir("2026-12", {})
        self.gastar("10.00", date(2026, 12, 3), self.lazer)
        orcamento = self.client.get(URL_DO_MES, {"mes": "2026-12"}).data["orcamento"]

        resp = self.client.patch(
            reverse("orcamentos-detail", args=[orcamento["id"]]),
            {"limites_categoria": [{"categoria": "LAZ", "limite": "50.00"}]},
            format="json",
        )

        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertEqual(resp.data["gastos_sem_limite"], [])
        [card] = resp.data["limites_categoria"]
        self.assertEqual(card["categoria"]["sigla"], "LAZ")
