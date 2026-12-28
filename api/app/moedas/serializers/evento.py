from django.db.models import Count, QuerySet, Sum
from rest_framework import serializers

from moedas.models import Categoria, Despesa, Evento, Integrante
from moedas.serializers.categoria import CategoriaSerializer


class EventoDoUsuarioField(serializers.PrimaryKeyRelatedField):
    """Aceita só Eventos do usuário logado e devolve id, nome e status."""

    def get_queryset(self) -> QuerySet[Evento]:
        """Limita os Eventos aos do usuário da requisição."""
        request = self.context.get("request")
        if request is None:
            return Evento.objects.none()
        return Evento.objects.filter(user=request.user)

    def use_pk_only_optimization(self) -> bool:
        """Precisa do objeto inteiro para devolver o nome."""
        return False

    def to_representation(self, value: Evento) -> dict:
        """Resumo do Evento dentro da despesa."""
        return {"id": value.pk, "nome": value.nome, "status": value.status}


class IntegranteSerializer(serializers.ModelSerializer):
    """Integrante de um Evento: nome e avatar."""

    class Meta:
        """Campos do Integrante; o Evento só é escrito."""

        model = Integrante
        fields = ("id", "evento", "nome", "avatar")

    evento = EventoDoUsuarioField(write_only=True)

    def validate_nome(self, value: str) -> str:
        """Nome sem espaços nas pontas e não vazio."""
        value = value.strip()
        if not value:
            msg = "Informe o nome do integrante."
            raise serializers.ValidationError(msg)
        return value


class EventoSerializer(serializers.ModelSerializer):
    """Evento com o total das despesas, a divisão por categoria e os integrantes."""

    class Meta:
        """Campos do Evento."""

        model = Evento
        fields = (
            "id",
            "nome",
            "status",
            "criado_em",
            "total",
            "quantidade_despesas",
            "por_categoria",
            "integrantes",
        )
        read_only_fields = ("criado_em",)

    total = serializers.SerializerMethodField()
    quantidade_despesas = serializers.SerializerMethodField()
    por_categoria = serializers.SerializerMethodField()
    integrantes = IntegranteSerializer(many=True, read_only=True)

    def validate_nome(self, value: str) -> str:
        """Nome sem espaços nas pontas e não vazio."""
        value = value.strip()
        if not value:
            msg = "Informe o nome do evento."
            raise serializers.ValidationError(msg)
        return value

    def get_total(self, evento: Evento) -> float:
        """Soma das despesas do Evento, em R$."""
        total = getattr(evento, "total_anotado", None)
        if total is None:
            total = evento.despesas.aggregate(t=Sum("valor"))["t"]
        return float(total or 0)

    def get_quantidade_despesas(self, evento: Evento) -> int:
        """Quantas despesas estão no Evento."""
        quantidade = getattr(evento, "quantidade_anotada", None)
        if quantidade is None:
            quantidade = evento.despesas.count()
        return quantidade

    def get_por_categoria(self, evento: Evento) -> list[dict]:
        """Total de cada categoria, do maior para o menor."""
        linhas = list(
            Despesa.objects.filter(evento=evento)
            .values("categoria")
            .annotate(total=Sum("valor"), quantidade=Count("pk"))
            .order_by("-total"),
        )
        categorias = Categoria.objects.in_bulk([linha["categoria"] for linha in linhas])
        return [
            {
                "categoria": CategoriaSerializer(categorias[linha["categoria"]]).data
                if linha["categoria"] in categorias
                else None,
                "total": float(linha["total"]),
                "quantidade": linha["quantidade"],
            }
            for linha in linhas
        ]


class AdicionarDespesasSerializer(serializers.Serializer):
    """Ids das despesas do usuário que entram no Evento."""

    despesas = serializers.ListField(child=serializers.IntegerField(), allow_empty=False)
