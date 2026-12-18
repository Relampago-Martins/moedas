import typing
from datetime import date, datetime
from decimal import Decimal

from django.db import transaction
from rest_framework import serializers

from moedas.models import Categoria, LimiteCategoria, Orcamento
from moedas.models.orcamento import Situacao
from moedas.serializers.categoria import CategoriaSerializer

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


def _valor_em_reais(**kwargs: object) -> serializers.DecimalField:
    """Campo de R$ só leitura, devolvido como número."""
    return serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        coerce_to_string=False,
        read_only=True,
        **kwargs,
    )


class LimitesCategoriaListSerializer(serializers.ListSerializer):
    """Lê os Limites por categoria já com o gasto do mês e ordenados pelo percentual usado."""

    def get_attribute(self, instance: Orcamento) -> list[LimiteCategoria]:
        """Usa os limites com gasto em vez do related manager."""
        return instance.limites_com_gasto()


class LimiteCategoriaSerializer(serializers.ModelSerializer):
    """Limite por categoria: escreve a sigla da categoria e lê o card com o gasto do mês."""

    categoria = serializers.PrimaryKeyRelatedField(
        queryset=Categoria.objects.filter(is_base=True, tipo="D"),
        error_messages={"does_not_exist": "Categoria de despesa inválida."},
    )
    limite = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        coerce_to_string=False,
        min_value=Decimal("0.01"),
        error_messages={"min_value": "O Limite por categoria precisa ser maior que zero."},
    )
    gasto = _valor_em_reais()
    restam = _valor_em_reais()
    situacao = serializers.ChoiceField(choices=Situacao.choices, read_only=True)

    class Meta:
        """Meta class para o serializer."""

        model = LimiteCategoria
        fields: typing.ClassVar = ["categoria", "limite", "gasto", "restam", "situacao"]
        list_serializer_class = LimitesCategoriaListSerializer

    def to_representation(self, instance: LimiteCategoria) -> dict:
        """Mostra a categoria completa em vez da sigla."""
        data = super().to_representation(instance)
        data["categoria"] = CategoriaSerializer(instance.categoria).data
        return data


class GastoSemLimiteSerializer(serializers.Serializer):
    """Categoria de despesa com Gasto no mês e sem Limite por categoria."""

    categoria = CategoriaSerializer(read_only=True)
    gasto = _valor_em_reais()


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
    total_gasto = _valor_em_reais()
    restam = _valor_em_reais()
    situacao = serializers.ChoiceField(choices=Situacao.choices, read_only=True)
    limites_categoria = LimiteCategoriaSerializer(many=True, required=False)
    sem_limite = GastoSemLimiteSerializer(many=True, read_only=True, source="gastos_sem_limite")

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
            "limites_categoria",
            "sem_limite",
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

    def validate_limites_categoria(self, limites: list[dict]) -> list[dict]:
        """Cada categoria aparece no máximo uma vez."""
        siglas = [limite["categoria"].pk for limite in limites]
        if len(siglas) != len(set(siglas)):
            msg = "Cada categoria pode ter só um limite."
            raise serializers.ValidationError(msg)
        return limites

    @transaction.atomic
    def create(self, validated_data: dict) -> Orcamento:
        """Cria o Orçamento com os Limites por categoria."""
        limites = validated_data.pop("limites_categoria", [])
        orcamento = super().create(validated_data)
        orcamento.substituir_limites_categoria(self._pares(limites))
        return orcamento

    @transaction.atomic
    def update(self, instance: Orcamento, validated_data: dict) -> Orcamento:
        """Edita o Orçamento; se vierem limites, eles substituem os do mês."""
        limites = validated_data.pop("limites_categoria", None)
        orcamento = super().update(instance, validated_data)
        if limites is not None:
            orcamento.substituir_limites_categoria(self._pares(limites))
        return orcamento

    @staticmethod
    def _pares(limites: list[dict]) -> list[tuple[str, Decimal]]:
        """Pares (sigla da categoria, limite) dos limites validados."""
        return [(limite["categoria"].pk, limite["limite"]) for limite in limites]
