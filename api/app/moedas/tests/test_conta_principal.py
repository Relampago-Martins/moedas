from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Banco, ContaBancaria


class ContaPrincipalTests(APITestCase):
    """A conta principal: uma por usuário, padrão dos formulários."""

    def setUp(self) -> None:
        """Loga um usuário e cria um banco."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)
        self.banco = Banco.objects.create(nome="Banco X", ispb="00000000")

    def criar(self, apelido: str, user: User | None = None) -> ContaBancaria:
        """Cria uma conta do usuário (ou de outro)."""
        return ContaBancaria.objects.create(
            user=user or self.user,
            banco=self.banco,
            apelido=apelido,
        )

    def principais(self) -> list[str]:
        """Apelidos das contas principais do usuário logado."""
        return list(
            ContaBancaria.objects.filter(user=self.user, principal=True).values_list(
                "apelido",
                flat=True,
            ),
        )

    def test_primeira_conta_nasce_principal(self) -> None:
        """Quem tem uma conta só já tem ela como padrão."""
        self.criar("Corrente")
        self.criar("Poupança")
        self.assertEqual(self.principais(), ["Corrente"])

    def test_marcar_outra_como_principal_tira_a_marca_da_anterior(self) -> None:
        """Pela API, marcar uma conta desmarca a outra."""
        self.criar("Corrente")
        poupanca = self.criar("Poupança")
        resp = self.client.patch(
            reverse("contas-bancarias-detail", args=[poupanca.id]),
            {"principal": True},
            format="json",
        )
        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertEqual(self.principais(), ["Poupança"])

    def test_desmarcar_a_unica_principal_nao_deixa_usuario_sem(self) -> None:
        """Sempre há uma principal enquanto o usuário tiver contas."""
        corrente = self.criar("Corrente")
        self.client.patch(
            reverse("contas-bancarias-detail", args=[corrente.id]),
            {"principal": False},
            format="json",
        )
        self.assertEqual(self.principais(), ["Corrente"])

    def test_excluir_a_principal_passa_a_marca_para_a_mais_antiga(self) -> None:
        """Sem a principal, a conta mais antiga que sobrou assume."""
        corrente = self.criar("Corrente")
        self.criar("Poupança")
        self.criar("Investimentos")
        resp = self.client.delete(reverse("contas-bancarias-detail", args=[corrente.id]))
        self.assertEqual(resp.status_code, 204)
        self.assertEqual(self.principais(), ["Poupança"])

    def test_principal_de_um_usuario_nao_mexe_na_de_outro(self) -> None:
        """Cada usuário tem a sua."""
        outro = User.objects.create_user("bia")
        self.criar("Corrente")
        self.criar("Da Bia", user=outro)
        self.assertEqual(self.principais(), ["Corrente"])
        self.assertTrue(ContaBancaria.objects.get(apelido="Da Bia").principal)

    def test_lista_traz_a_principal_primeiro(self) -> None:
        """O front acha a principal sem procurar: é a primeira da lista."""
        self.criar("Corrente")
        poupanca = self.criar("Poupança")
        poupanca.saldo = 1000
        poupanca.save()
        resp = self.client.get(reverse("contas-bancarias-list"))
        self.assertEqual(resp.data[0]["apelido"], "Corrente")
        self.assertTrue(resp.data[0]["principal"])

    def test_criar_ja_como_principal_tira_a_marca_da_anterior(self) -> None:
        """O switch "Conta principal" do cadastro troca a principal sem perguntar."""
        self.criar("Corrente")
        resp = self.client.post(
            reverse("contas-bancarias-list"),
            {"banco": self.banco.id, "apelido": "Poupança", "principal": True},
            format="json",
        )
        self.assertEqual(resp.status_code, 201, resp.data)
        self.assertEqual(self.principais(), ["Poupança"])

    def test_criar_sem_marcar_principal_mantem_a_anterior(self) -> None:
        """Com o switch desligado, a principal continua a mesma."""
        self.criar("Corrente")
        resp = self.client.post(
            reverse("contas-bancarias-list"),
            {"banco": self.banco.id, "apelido": "Poupança", "principal": False},
            format="json",
        )
        self.assertEqual(resp.status_code, 201, resp.data)
        self.assertEqual(self.principais(), ["Corrente"])


class ApelidoPadraoTests(APITestCase):
    """Apelido é opcional: vazio vira o nome do banco."""

    def setUp(self) -> None:
        """Loga um usuário e cria um banco."""
        self.user = User.objects.create_user("ana")
        self.client.force_authenticate(self.user)
        self.banco = Banco.objects.create(nome="Nu Pagamentos S.A.", abreviacao="Nubank", ispb="1")

    def criar(self, **dados: object) -> dict:
        """Cria uma conta pela API e devolve a resposta."""
        resp = self.client.post(
            reverse("contas-bancarias-list"),
            {"banco": self.banco.id, **dados},
            format="json",
        )
        self.assertEqual(resp.status_code, 201, resp.data)
        return resp.data

    def test_sem_apelido_usa_o_nome_do_banco(self) -> None:
        """Nem precisa mandar o campo."""
        self.assertEqual(self.criar()["apelido"], "Nubank")

    def test_segunda_conta_no_mesmo_banco_ganha_numero(self) -> None:
        """Duas contas sem apelido no mesmo banco não ficam com o mesmo nome."""
        self.criar(apelido="")
        self.assertEqual(self.criar(apelido="  ")["apelido"], "Nubank 2")
        self.assertEqual(self.criar()["apelido"], "Nubank 3")

    def test_apelido_informado_e_mantido(self) -> None:
        """Quem escreve um apelido fica com ele."""
        self.assertEqual(self.criar(apelido="Salário")["apelido"], "Salário")

    def test_saldo_pode_ser_negativo(self) -> None:
        """Conta no cheque especial começa negativa."""
        self.assertEqual(self.criar(saldo="-150.00")["saldo"], "-150.00")
