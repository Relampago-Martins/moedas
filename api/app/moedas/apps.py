from django.apps import AppConfig
from django.db.backends.base.base import BaseDatabaseWrapper
from django.db.backends.signals import connection_created


def registrar_funcoes_sqlite(
    sender: object,  # noqa: ARG001
    connection: BaseDatabaseWrapper,
    **kwargs: object,  # noqa: ARG001
) -> None:
    """Dá ao SQLite o TRANSLATE que o lookup ``tcontains`` usa."""
    if connection.vendor == "sqlite":
        from moedas.lookups import sqlite_translate  # noqa: PLC0415

        connection.connection.create_function("TRANSLATE", 3, sqlite_translate, deterministic=True)


class MoedasConfig(AppConfig):
    """App do domínio de finanças."""

    default_auto_field = "django.db.models.BigAutoField"
    name = "moedas"

    def ready(self) -> None:
        """Registra os lookups customizados e as funções do SQLite."""
        from moedas import lookups  # noqa: F401, PLC0415

        connection_created.connect(registrar_funcoes_sqlite)
