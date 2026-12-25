from rest_framework.pagination import PageNumberPagination


class MovimentacaoPagination(PageNumberPagination):
    """20 movimentações por página (`?page=N`)."""

    page_size = 20


class BancoPagination(PageNumberPagination):
    """20 bancos por página (`?page=N`), para a lista carregar ao rolar."""

    page_size = 20
