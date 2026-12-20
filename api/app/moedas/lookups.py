"""Lookups customizados para filtros de texto."""

import unicodedata
from typing import Any

from django.db.backends.base.base import BaseDatabaseWrapper
from django.db.models import CharField, Lookup
from django.db.models.sql.compiler import SQLCompiler

COM_ACENTO = "ÁÀÂÃÄáàâãäÉÈÊËéèêëÍÌÎÏíìîïÓÒÔÕÖóòôõöÚÙÛÜúùûüÇçÑñ"
SEM_ACENTO = "aaaaaaaaaaeeeeeeeeiiiiiiiioooooooooouuuuuuuuccnn"


def sqlite_translate(texto: str | None, de: str, para: str) -> str | None:
    """Equivalente ao TRANSLATE do Postgres, que o SQLite não tem."""
    if texto is None:
        return None
    return texto.translate(str.maketrans(de, para))


def normalizar(texto: str) -> str:
    """Remove acentos e deixa em minúsculas."""
    decomposto = unicodedata.normalize("NFKD", texto.lower())
    return "".join(c for c in decomposto if not unicodedata.combining(c))


@CharField.register_lookup
class TContains(Lookup):
    """Contém, sem diferenciar maiúsculas nem acentos.

    Uso: ``Movimentacao.objects.filter(descricao__tcontains="cafe")`` acha "Café".
    """

    lookup_name = "tcontains"
    prepare_rhs = False

    def get_db_prep_lookup(
        self,
        value: str,
        connection: BaseDatabaseWrapper,
    ) -> tuple[str, list[str]]:
        """Normaliza o termo no Python e escapa os curingas do LIKE."""
        termo = connection.ops.prep_for_like_query(normalizar(str(value)))
        return "%s", [f"%{termo}%"]

    def as_sql(
        self,
        compiler: SQLCompiler,
        connection: BaseDatabaseWrapper,
    ) -> tuple[str, list[Any]]:
        """LOWER(TRANSLATE(coluna, acentos, sem acentos)) LIKE %termo%."""
        lhs, lhs_params = self.process_lhs(compiler, connection)
        rhs, rhs_params = self.process_rhs(compiler, connection)
        operador = connection.operators["contains"] % rhs
        sql = f"LOWER(TRANSLATE({lhs}, %s, %s)) {operador}"
        return sql, [*lhs_params, COM_ACENTO, SEM_ACENTO, *rhs_params]
