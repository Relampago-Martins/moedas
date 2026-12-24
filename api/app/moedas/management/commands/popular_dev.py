"""Cadastra um usuário de teste com conta, movimentações e orçamentos no banco de dev.

Só roda em banco cujo nome termina em `_dev`. A senha do usuário vem da variável de ambiente
DEV_TESTE_SENHA, para não ficar no repositório. Se o usuário de teste já existe, não faz nada.
"""

from __future__ import annotations

import os
import typing

from django.conf import settings
from django.contrib.auth.models import User
from django.core.management import call_command
from django.core.management.base import BaseCommand, CommandError
from django.db import connection, transaction
from django.utils import timezone

from moedas.management import dados_teste as dados
from moedas.models import (
    Banco,
    Categoria,
    ContaBancaria,
    Despesa,
    Estrategia,
    LimiteCategoria,
    Orcamento,
    Receita,
)

if typing.TYPE_CHECKING:
    from datetime import date

FIXTURES = settings.BASE_DIR / "fixtures"


class Command(BaseCommand):
    """Popula o banco de desenvolvimento com dados de teste."""

    help = "Cadastra o usuário de teste e seus dados no banco de dev (nome terminado em _dev)."

    def handle(self, *_args: object, **_options: object) -> None:
        """Confere o banco e a senha, e cadastra o que falta."""
        nome_banco = str(connection.settings_dict["NAME"])
        if not nome_banco.endswith("_dev"):
            msg = f"Recusando popular '{nome_banco}': só bancos terminados em _dev."
            raise CommandError(msg)

        senha = os.environ.get("DEV_TESTE_SENHA", "")
        if not senha:
            msg = "Defina DEV_TESTE_SENHA (senha do usuário de teste) para popular o banco."
            raise CommandError(msg)

        if User.objects.filter(username=dados.USERNAME).exists():
            self.stdout.write(f"Usuário {dados.USERNAME} já existe, nada a fazer.")
            return

        if not Categoria.objects.exists():
            call_command("loaddata", FIXTURES / "categorias.json", verbosity=0)
        if not Banco.objects.exists():
            call_command("loaddata", FIXTURES / "bancos.json", verbosity=0)

        with transaction.atomic():
            user = User.objects.create_user(dados.USERNAME, dados.EMAIL, senha)
            Estrategia.objects.create(user=user, **dados.ESTRATEGIA)
            conta = ContaBancaria.objects.create(
                user=user,
                apelido="Conta corrente",
                banco=Banco.objects.filter(ispb=dados.ISPB_NUBANK).first() or Banco.objects.first(),
                saldo=dados.SALDO_INICIAL,
            )
            cadastrar_meses(user, conta, timezone.localdate())

        self.stdout.write(self.style.SUCCESS(f"Usuário {dados.USERNAME} cadastrado."))


def cadastrar_meses(user: User, conta: ContaBancaria, hoje: date) -> None:
    """Cadastra as movimentações e os orçamentos de cada mês, sem datas no futuro."""
    for atras, mes in dados.meses(hoje):
        receitas = dados.RECEITAS_TODO_MES + dados.RECEITAS_AVULSAS.get(atras, [])
        despesas = dados.DESPESAS_TODO_MES + dados.DESPESAS_AVULSAS.get(atras, [])
        for item in receitas:
            data = mes.replace(day=item.dia)
            if data <= hoje:
                Receita.objects.create(
                    user=user,
                    conta_bancaria=conta,
                    descricao=item.descricao,
                    valor=item.valor,
                    categoria_id=item.categoria,
                    data=data,
                )
        for item in despesas:
            data = mes.replace(day=item.dia)
            if data <= hoje:
                Despesa.objects.create(
                    user=user,
                    conta_bancaria=conta,
                    descricao=item.descricao,
                    valor=item.valor,
                    categoria_id=item.categoria,
                    data=data,
                    forma_pagamento=item.forma_pagamento,
                    pago=atras > 0 or item.descricao != dados.DESPESA_PENDENTE,
                )
        if atras < dados.MESES_DE_HISTORICO:
            orcamento = Orcamento.objects.create(
                user=user,
                mes=mes,
                limite_gastos=dados.LIMITE_GASTOS,
            )
            LimiteCategoria.objects.bulk_create(
                LimiteCategoria(orcamento=orcamento, categoria_id=sigla, limite=limite)
                for sigla, limite in dados.LIMITES_CATEGORIA.items()
            )
