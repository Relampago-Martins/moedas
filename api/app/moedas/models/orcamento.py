from __future__ import annotations

import typing
from datetime import date
from decimal import Decimal
from functools import cached_property

from django.core.validators import MinValueValidator
from django.db import models, transaction
from django.db.models import Sum
from django.utils import timezone

from moedas.models.categoria import Categoria
from moedas.models.movimentacao import Movimentacao

if typing.TYPE_CHECKING:
    from django.contrib.auth.models import User


LIMIAR_ATENCAO = Decimal("0.80")


class GastoSemLimite(typing.NamedTuple):
    """Gasto do mês em uma categoria de despesa que não tem Limite por categoria."""

    categoria: Categoria
    gasto: Decimal


class Situacao(models.TextChoices):
    """Quanto de um limite já virou Gasto no mês."""

    DENTRO = "dentro", "Dentro"
    ATENCAO = "atencao", "Atenção"
    PASSOU = "passou", "Passou"


def situacao_do_limite(gasto: Decimal, limite: Decimal) -> Situacao:
    """Dentro abaixo de 80% do limite, Atenção de 80% a 100%, Passou acima de 100%."""
    if gasto > limite:
        return Situacao.PASSOU
    if gasto >= limite * LIMIAR_ATENCAO:
        return Situacao.ATENCAO
    return Situacao.DENTRO


def categorias_limitaveis() -> models.QuerySet[Categoria]:
    """Categorias que podem receber Limite por categoria: as base de despesa."""
    return Categoria.objects.filter(is_base=True, tipo="D")


def mes_atual() -> date:
    """Primeiro dia do mês atual, no fuso do projeto."""
    return timezone.localdate().replace(day=1)


def _proximo_mes(mes: date) -> date:
    """Primeiro dia do mês seguinte."""
    return date(mes.year + mes.month // 12, mes.month % 12 + 1, 1)


class OrcamentoManager(models.Manager["Orcamento"]):
    """Manager do Orçamento."""

    def do_mes(self, user: User, mes: date) -> Orcamento | None:
        """Orçamento do mês, criado como cópia do mais recente anterior se ainda não existir.

        Retorna `None` quando o usuário não tem nenhum Orçamento anterior ao mês.
        """
        orcamentos = self.filter(user=user)
        orcamento = orcamentos.filter(mes=mes).first()
        if orcamento:
            return orcamento

        anterior = orcamentos.filter(mes__lt=mes).order_by("-mes").first()
        if not anterior:
            return None

        with transaction.atomic():
            orcamento, criado = self.get_or_create(
                user=user,
                mes=mes,
                defaults={"limite_gastos": anterior.limite_gastos},
            )
            if criado:
                orcamento.copiar_limites_categoria(anterior)
        return orcamento


class Orcamento(models.Model):
    """Plano de quanto o usuário pode gastar em um mês específico, em R$.

    Existe no máximo um por usuário por mês. Um mês novo nasce como cópia do Orçamento mais
    recente anterior (veja `docs/adr/0001-orcamento-mensal-em-reais-separado-da-estrategia.md`).
    """

    user = models.ForeignKey(
        "auth.User",
        on_delete=models.CASCADE,
        related_name="orcamentos",
    )
    mes = models.DateField(help_text="Primeiro dia do mês do orçamento")
    limite_gastos = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal("0.01"))],
        verbose_name="Limite de gastos",
    )

    objects = OrcamentoManager()

    class Meta:
        """Meta class para o modelo de orçamento."""

        db_table = "orcamento"
        verbose_name = "Orçamento"
        verbose_name_plural = "Orçamentos"
        ordering: typing.ClassVar = ["user", "-mes"]
        constraints: typing.ClassVar = [
            models.UniqueConstraint(fields=["user", "mes"], name="orcamento_unico_por_mes"),
        ]

    def __str__(self) -> str:
        """Retorna uma representação em string do objeto."""
        return f"Orçamento de {self.user.username} em {self.mes:%m/%Y}"

    def despesas_do_mes(self) -> models.QuerySet[Movimentacao]:
        """Despesas do usuário com data dentro do mês."""
        return Movimentacao.objects.filter(
            user=self.user,
            tipo="D",
            data__gte=self.mes,
            data__lt=_proximo_mes(self.mes),
        )

    @cached_property
    def total_gasto(self) -> Decimal:
        """Soma das Despesas do usuário com data dentro do mês, com ou sem categoria."""
        total = self.despesas_do_mes().aggregate(total=Sum("valor"))["total"]
        return total or Decimal("0.00")

    def limites_com_gasto(self) -> list[LimiteCategoria]:
        """Limites por categoria com o gasto do mês, do maior percentual usado ao menor."""
        limites = list(self.limites_categoria.select_related("categoria"))
        gastos = dict(
            self.despesas_do_mes()
            .filter(categoria__in=[limite.categoria_id for limite in limites])
            .values_list("categoria")
            .annotate(total=Sum("valor")),
        )
        for limite in limites:
            limite.gasto = gastos.get(limite.categoria_id, Decimal("0.00"))
        return sorted(limites, key=lambda limite: limite.percentual_usado, reverse=True)

    def gastos_sem_limite(self) -> list[GastoSemLimite]:
        """Categorias de despesa com Gasto no mês e sem Limite por categoria, do maior gasto."""
        gastos = (
            self.despesas_do_mes()
            .filter(categoria__in=categorias_limitaveis())
            .exclude(categoria__in=self.limites_categoria.values("categoria"))
            .values_list("categoria")
            .annotate(total=Sum("valor"))
        )
        categorias = Categoria.objects.in_bulk([sigla for sigla, _ in gastos])
        itens = [GastoSemLimite(categorias[sigla], total) for sigla, total in gastos]
        return sorted(itens, key=lambda item: item.gasto, reverse=True)

    def substituir_limites_categoria(self, limites: typing.Iterable[tuple[str, Decimal]]) -> None:
        """Troca os Limites por categoria do mês pelos pares (sigla da categoria, limite)."""
        self.limites_categoria.all().delete()
        LimiteCategoria.objects.bulk_create(
            LimiteCategoria(orcamento=self, categoria_id=sigla, limite=limite)
            for sigla, limite in limites
        )

    def copiar_limites_categoria(self, origem: Orcamento) -> None:
        """Copia os Limites por categoria de outro Orçamento para este."""
        self.substituir_limites_categoria(
            origem.limites_categoria.values_list("categoria_id", "limite"),
        )

    @property
    def restam(self) -> Decimal:
        """Quanto ainda cabe no Limite de gastos; negativo quando passou."""
        return self.limite_gastos - self.total_gasto

    @property
    def situacao(self) -> Situacao:
        """Situação do Limite de gastos no mês."""
        return situacao_do_limite(self.total_gasto, self.limite_gastos)


class LimiteCategoria(models.Model):
    """Valor máximo de Gasto em uma categoria de despesa que o Orçamento permite no mês."""

    orcamento = models.ForeignKey(
        Orcamento,
        on_delete=models.CASCADE,
        related_name="limites_categoria",
    )
    categoria = models.ForeignKey("moedas.Categoria", on_delete=models.CASCADE)
    limite = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal("0.01"))],
        verbose_name="Limite por categoria",
    )

    class Meta:
        """Meta class para o modelo de limite por categoria."""

        db_table = "orcamento_limite_categoria"
        verbose_name = "Limite por categoria"
        verbose_name_plural = "Limites por categoria"
        constraints: typing.ClassVar = [
            models.UniqueConstraint(
                fields=["orcamento", "categoria"],
                name="limite_unico_por_categoria",
            ),
        ]

    def __str__(self) -> str:
        """Retorna uma representação em string do objeto."""
        return f"Limite de {self.categoria_id} em {self.orcamento}"

    @cached_property
    def gasto(self) -> Decimal:
        """Despesas da categoria no mês; `Orcamento.limites_com_gasto` já preenche de uma vez."""
        total = (
            self.orcamento.despesas_do_mes()
            .filter(categoria_id=self.categoria_id)
            .aggregate(total=Sum("valor"))["total"]
        )
        return total or Decimal("0.00")

    @property
    def restam(self) -> Decimal:
        """Quanto ainda cabe no limite da categoria; negativo quando passou."""
        return self.limite - self.gasto

    @property
    def percentual_usado(self) -> Decimal:
        """Fração do limite que já virou Gasto (1 = 100%)."""
        return self.gasto / self.limite

    @property
    def situacao(self) -> Situacao:
        """Situação do limite da categoria no mês."""
        return situacao_do_limite(self.gasto, self.limite)
