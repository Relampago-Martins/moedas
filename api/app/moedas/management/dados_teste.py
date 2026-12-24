"""Dados de teste que o comando popular_dev cadastra no banco de desenvolvimento.

As datas são relativas ao mês atual, para as telas sempre terem o que mostrar.
"""

from __future__ import annotations

import typing
from datetime import date
from decimal import Decimal

USERNAME = "teste"
EMAIL = "teste@pharus.site"
ISPB_NUBANK = "18236120"
SALDO_INICIAL = Decimal("1500.00")
MESES_DE_HISTORICO = 3

ESTRATEGIA: dict[str, Decimal] = {
    "percentual_gastos": Decimal(50),
    "percentual_investimentos": Decimal(20),
    "percentual_dividas": Decimal(10),
    "percentual_reserva": Decimal(20),
}

# Mesmo orçamento em todos os meses. No mês atual a Alimentação passa do limite e o
# Transporte fica em atenção, para as três situações aparecerem na tela.
LIMITE_GASTOS = Decimal("3500.00")
LIMITES_CATEGORIA: dict[str, Decimal] = {
    "A": Decimal("1000.00"),
    "T": Decimal("330.00"),
    "L": Decimal("300.00"),
    "AS": Decimal("100.00"),
}


class Lancamento(typing.NamedTuple):
    """Uma movimentação de um mês: dia, descrição, valor, categoria e forma de pagamento."""

    dia: int
    descricao: str
    valor: Decimal
    categoria: str
    forma_pagamento: str = ""


RECEITAS_TODO_MES = [Lancamento(5, "Salário", Decimal("5200.00"), "SAL")]

DESPESAS_TODO_MES = [
    Lancamento(6, "Aluguel", Decimal("1400.00"), "O", "pix"),
    Lancamento(8, "Mercado", Decimal("420.50"), "A", "deb"),
    Lancamento(10, "Combustível", Decimal("250.00"), "T", "cre"),
    Lancamento(12, "Streaming", Decimal("55.90"), "AS", "cre"),
    Lancamento(14, "Farmácia", Decimal("86.30"), "S", "deb"),
    Lancamento(15, "Mercado", Decimal("385.90"), "A", "deb"),
    Lancamento(18, "Uber", Decimal("48.70"), "T", "cre"),
    Lancamento(20, "Cinema", Decimal("72.00"), "L", "cre"),
    Lancamento(22, "Mercado", Decimal("298.40"), "A", "cre"),
    Lancamento(23, "Conta de luz", Decimal("180.00"), "O", "pix"),
    Lancamento(25, "Restaurante", Decimal("138.00"), "A", "cre"),
]

# Lançamentos de um mês só, pelo número de meses antes do atual.
RECEITAS_AVULSAS = {3: [Lancamento(19, "Venda da bicicleta", Decimal("600.00"), "VEN")]}
DESPESAS_AVULSAS = {
    2: [Lancamento(27, "Tênis", Decimal("210.00"), "V", "cre")],
    1: [Lancamento(16, "Curso online", Decimal("149.00"), "E", "pix")],
}

# No mês atual a conta de luz ainda não foi paga.
DESPESA_PENDENTE = "Conta de luz"


def meses(hoje: date) -> list[tuple[int, date]]:
    """Primeiro dia de cada mês, do mais antigo ao atual, com quantos meses atrás ele fica."""
    resultado = []
    for atras in range(MESES_DE_HISTORICO, -1, -1):
        total = hoje.year * 12 + hoje.month - 1 - atras
        resultado.append((atras, date(total // 12, total % 12 + 1, 1)))
    return resultado
