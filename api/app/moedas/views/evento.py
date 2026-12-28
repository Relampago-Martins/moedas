from django.db.models import Count, DecimalField, QuerySet, Sum, Value
from django.db.models.functions import Coalesce
from rest_framework import mixins, viewsets
from rest_framework.decorators import action
from rest_framework.request import Request
from rest_framework.response import Response

from moedas.models import Despesa, Evento, Integrante
from moedas.serializers import (
    AdicionarDespesasSerializer,
    EventoSerializer,
    IntegranteSerializer,
)


class EventoViewSet(viewsets.ModelViewSet):
    """Eventos do usuário logado. Apagar um Evento só tira as despesas dele, não as apaga."""

    serializer_class = EventoSerializer

    def get_queryset(self) -> QuerySet[Evento]:
        """Só os Eventos do usuário, com total e quantidade de despesas."""
        queryset = (
            Evento.objects.filter(user=self.request.user)
            .annotate(
                total_anotado=Coalesce(
                    Sum("despesas__valor"),
                    Value(0),
                    output_field=DecimalField(max_digits=14, decimal_places=2),
                ),
                quantidade_anotada=Count("despesas"),
            )
            .prefetch_related("integrantes")
        )
        status = self.request.query_params.get("status")
        if status:
            queryset = queryset.filter(status=status)
        return queryset

    def perform_create(self, serializer: EventoSerializer) -> None:
        """Cria o Evento para o usuário logado."""
        serializer.save(user=self.request.user)

    @action(detail=True, methods=["post"], url_path="adicionar-despesas")
    def adicionar_despesas(self, request: Request, pk: str | None = None) -> Response:  # noqa: ARG002
        """Coloca despesas do usuário no Evento. Uma despesa está em no máximo um Evento."""
        evento = self.get_object()
        dados = AdicionarDespesasSerializer(data=request.data)
        dados.is_valid(raise_exception=True)
        Despesa.objects.filter(user=request.user, pk__in=dados.validated_data["despesas"]).update(
            evento=evento,
        )
        return Response(self.get_serializer(self.get_object()).data)


class IntegranteViewSet(
    mixins.CreateModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """Integrantes dos Eventos do usuário logado."""

    serializer_class = IntegranteSerializer

    def get_queryset(self) -> QuerySet[Integrante]:
        """Só integrantes de Eventos do usuário."""
        return Integrante.objects.filter(evento__user=self.request.user)
