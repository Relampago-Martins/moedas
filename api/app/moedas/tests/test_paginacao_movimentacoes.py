from datetime import date
from decimal import Decimal

from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Categoria, Despesa, Receita

URL = reverse("movimentacoes-list")
URL_RESUMO = reverse("movimentacoes-resumo")
ANO = {"periodo_after": "2026-01-01", "periodo_before": "2026-12-31"}
TOTAL_DESPESAS = 30


class PaginacaoMovimentacoesTests(APITestCase):
    """Lista em páginas de 20 e o resumo do período inteiro."""

    def setUp(self) -> None:
        """Loga um usuário com 30 despesas em dois dias e uma receita."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)
        self.lazer = Categoria.objects.create(sigla="LAZ", nome="Lazer", is_base=True)
        self.salario = Categoria.objects.create(sigla="SAL", nome="Salário", tipo="R", is_base=True)
        for i in range(TOTAL_DESPESAS):
            self.gastar(self.user, date(2026, 3, 1 + i % 2))
        Receita.objects.create(
            user=self.user,
            descricao="Salário",
            valor=Decimal("5000.50"),
            data=date(2026, 5, 5),
            categoria=self.salario,
        )

    def gastar(self, user: User, data: date) -> None:
        """Registra uma Despesa de R$ 10."""
        Despesa.objects.create(
            user=user,
            descricao="Cinema",
            valor=Decimal(10),
            data=data,
            categoria=self.lazer,
            forma_pagamento="pix",
        )

    def test_paginas_somam_a_lista_sem_repetir(self) -> None:
        """A primeira página tem 20, a segunda o resto, sem item repetido."""
        primeira = self.client.get(URL, ANO).data
        segunda = self.client.get(URL, {**ANO, "page": 2}).data
        self.assertEqual(primeira["count"], 31)
        self.assertEqual(len(primeira["results"]), 20)
        self.assertIsNotNone(primeira["next"])
        self.assertIsNone(segunda["next"])
        ids = {m["id"] for m in [*primeira["results"], *segunda["results"]]}
        self.assertEqual(len(ids), 31)

    def test_resumo_soma_o_periodo_inteiro(self) -> None:
        """O total não para na primeira página e vem somado por dia."""
        resumo = self.client.get(URL_RESUMO, ANO).json()
        self.assertEqual(resumo["D"]["total"], 300)
        self.assertEqual(
            resumo["D"]["por_dia"],
            [{"data": "2026-03-01", "valor": 150}, {"data": "2026-03-02", "valor": 150}],
        )
        self.assertEqual(resumo["R"]["total"], 5000.5)

    def test_resumo_respeita_periodo_e_filtros(self) -> None:
        """Um dia só e um tipo só."""
        dia = {"periodo_after": "2026-03-01", "periodo_before": "2026-03-01"}
        self.assertEqual(self.client.get(URL_RESUMO, dia).json()["D"]["total"], 150)
        receitas = self.client.get(URL_RESUMO, {**ANO, "tipo": "R"}).json()
        self.assertEqual(receitas["D"], {"total": 0, "por_dia": []})

    def test_resumo_nao_soma_outro_usuario(self) -> None:
        """Só entram movimentações do usuário logado."""
        self.gastar(User.objects.create_user("bia"), date(2026, 3, 1))
        self.assertEqual(self.client.get(URL_RESUMO, ANO).json()["D"]["total"], 300)

    def test_filtros_valem_em_todas_as_paginas(self) -> None:
        """Busca, categoria e tipo filtram a lista paginada e o resumo do mesmo jeito."""
        for i in range(25):
            Despesa.objects.create(
                user=self.user,
                descricao=f"Café {i}",
                valor=Decimal(2),
                data=date(2026, 4, 1),
                categoria=self.lazer,
                forma_pagamento="pix",
            )
        for filtro, total in (
            ({"busca": "cafe"}, 25),
            ({"categorias": "LAZ"}, 55),
            ({"tipo": "R"}, 1),
            ({"busca": "cafe", "categorias": "SAL"}, 0),
        ):
            with self.subTest(filtro=filtro):
                params = {**ANO, **filtro}
                itens = []
                pagina = 1
                while pagina:
                    resp = self.client.get(URL, {**params, "page": pagina}).data
                    itens += resp["results"]
                    pagina = pagina + 1 if resp["next"] else None
                self.assertEqual(len(itens), total)
                resumo = self.client.get(URL_RESUMO, params).json()
                self.assertEqual(
                    sum(Decimal(item["valor"]) for item in itens),
                    Decimal(str(resumo["D"]["total"])) + Decimal(str(resumo["R"]["total"])),
                )
