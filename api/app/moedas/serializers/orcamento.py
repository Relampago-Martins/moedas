import typing
from datetime import date, datetime
from decimal import Decimal

from rest_framework import serializers

from moedas.models import Orcamento
from moedas.models.orcamento import Situacao

FORMATO_MES = "%Y-%m"


def parse_mes(valor: str) -> date:
    """Lê um mês no formato `AAAA-MM` como o primeiro dia desse mês."""
    try:
        return datetime.strptime(valor, FORMATO_MES).date()  # noqa: DTZ007
    except (TypeError, ValueError) as exc:
        msg = "Informe o mês no formato AAAA-MM."
        raise serializers.ValidationError(msg) from exc


class MesField(serializers.Field):
    """Mês no formato `AAAA-MM`, guardado como o primeiro dia do mês."""

    def to_representation(self, value: date) -> str:
        """Formata o mês como `AAAA-MM`."""
        return value.strftime(FORMATO_MES)

    def to_internal_value(self, data: str) -> date:
        """Lê o mês no formato `AAAA-MM`."""
        return parse_mes(data)


class OrcamentoDoMesSerializer(serializers.ModelSerializer):
    """Serializer para o Orçamento do mês."""

    mes = MesField()
    limite_gastos = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        coerce_to_string=False,
        min_value=Decimal("0.01"),
        error_messages={"min_value": "O Limite de gastos precisa ser maior que zero."},
    )
    total_gasto = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        coerce_to_string=False,
        read_only=True,
    )
    restam = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        coerce_to_string=False,
        read_only=True,
    )
    situacao = serializers.ChoiceField(choices=Situacao.choices, read_only=True)

    class Meta:
        """Meta class para o serializer."""

        model = Orcamento
        fields: typing.ClassVar = [
            "id",
            "mes",
            "limite_gastos",
            "total_gasto",
            "restam",
            "situacao",
        ]

    def validate_mes(self, mes: date) -> date:
        """O mês não muda depois de criado e cada usuário tem um Orçamento por mês."""
        if self.instance:
            if mes != self.instance.mes:
                msg = "O mês do Orçamento não pode ser alterado."
                raise serializers.ValidationError(msg)
            return mes

        user = self.context["request"].user
        if Orcamento.objects.filter(user=user, mes=mes).exists():
            msg = "Já existe um Orçamento para este mês."
            raise serializers.ValidationError(msg)
        return mes
