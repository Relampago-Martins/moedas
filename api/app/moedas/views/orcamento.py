from rest_framework import mixins, viewsets
from rest_framework.decorators import action
from rest_framework.request import Request
from rest_framework.response import Response

from moedas.models import Orcamento
from moedas.serializers import OrcamentoDoMesSerializer
from moedas.serializers.orcamento import parse_mes


class OrcamentoViewSet(
    mixins.CreateModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """Orçamento do mês do usuário logado. Não existe apagar o Orçamento do mês."""

    serializer_class = OrcamentoDoMesSerializer

    def get_queryset(self):  # noqa: ANN201
        """Só os Orçamentos do usuário logado."""
        return Orcamento.objects.filter(user=self.request.user)

    def perform_create(self, serializer: OrcamentoDoMesSerializer) -> None:
        """Cria o Orçamento para o usuário logado."""
        serializer.save(user=self.request.user)

    @action(detail=False, methods=["get"], url_path="do-mes")
    def do_mes(self, request: Request) -> Response:
        """Orçamento do mês `?mes=AAAA-MM`."""
        mes = parse_mes(request.query_params.get("mes"))
        orcamento = Orcamento.objects.do_mes(request.user, mes)
        data = self.get_serializer(orcamento).data if orcamento else None
        return Response({"orcamento": data})
