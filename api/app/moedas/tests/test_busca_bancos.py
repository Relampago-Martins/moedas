from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework.test import APITestCase

from moedas.models import Banco

URL = reverse("bancos-list")
TOTAL_EXTRAS = 25


class BuscaBancosTests(APITestCase):
    """Busca no nome e na abreviação, em páginas de 20."""

    def setUp(self) -> None:
        """Loga um usuário e cadastra o Nubank e mais 25 bancos."""
        self.client.force_authenticate(User.objects.create_user("ana"))
        Banco.objects.create(ispb="18236120", nome="Nu Pagamentos S.A.", abreviacao="Nubank")
        Banco.objects.create(ispb="00000000", nome="Banco do Brasil S.A.", abreviacao="BB")
        for i in range(TOTAL_EXTRAS):
            Banco.objects.create(ispb=f"9{i:07}", nome=f"Cooperativa {i}", abreviacao=f"Coop {i}")

    def buscar(self, termo: str) -> list[str]:
        """Abreviações dos bancos achados na primeira página."""
        resp = self.client.get(URL, {"busca": termo})
        return [banco["abreviacao"] for banco in resp.data["results"]]

    def test_acha_pela_abreviacao(self) -> None:
        """Escrever "nubank" acha o Nu Pagamentos."""
        self.assertEqual(self.buscar("nubank"), ["Nubank"])

    def test_acha_pelo_nome_sem_acento(self) -> None:
        """O nome também conta, sem diferenciar maiúsculas."""
        self.assertEqual(self.buscar("PAGAMENTOS"), ["Nubank"])

    def test_pagina_de_20_sem_repetir(self) -> None:
        """A primeira página tem 20 bancos e a segunda o resto."""
        primeira = self.client.get(URL).data
        segunda = self.client.get(URL, {"page": 2}).data
        self.assertEqual(primeira["count"], TOTAL_EXTRAS + 2)
        self.assertEqual(len(primeira["results"]), 20)
        ids = [b["id"] for b in primeira["results"] + segunda["results"]]
        self.assertEqual(len(set(ids)), TOTAL_EXTRAS + 2)
        self.assertIsNone(segunda["next"])
