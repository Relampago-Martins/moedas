from rest_framework.pagination import PageNumberPagination


class MovimentacaoPagination(PageNumberPagination):
    """20 movimentações por página (`?page=N`)."""

    page_size = 20
