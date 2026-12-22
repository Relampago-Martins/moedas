from rest_framework.pagination import PageNumberPagination


class MovimentacaoPagination(PageNumberPagination):
    """50 movimentações por página (`?page=N`)."""

    page_size = 50
