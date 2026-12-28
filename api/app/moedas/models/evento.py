from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models

QUANTIDADE_AVATARES = 6


class StatusEvento(models.TextChoices):
    """Um Evento acontecendo agora aparece no cadastro de despesas; encerrado, só na aba Eventos."""

    ACONTECENDO = "acontecendo", "Acontecendo agora"
    ENCERRADO = "encerrado", "Encerrado"


class Evento(models.Model):
    """Agrupador de despesas que fazem sentido juntas, como uma viagem.

    Não tem período e não muda o Gasto do mês nem o Orçamento.
    """

    user = models.ForeignKey(
        "auth.User",
        on_delete=models.CASCADE,
        related_name="eventos",
    )
    nome = models.CharField(max_length=80)
    status = models.CharField(
        max_length=11,
        choices=StatusEvento.choices,
        default=StatusEvento.ACONTECENDO,
    )
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        """Mais recentes primeiro."""

        ordering = ("-criado_em",)

    def __str__(self) -> str:
        """Nome do Evento."""
        return self.nome


class Integrante(models.Model):
    """Uma pessoa que participa de um Evento. Por enquanto só nome e avatar."""

    evento = models.ForeignKey(
        Evento,
        on_delete=models.CASCADE,
        related_name="integrantes",
    )
    nome = models.CharField(max_length=60)
    avatar = models.PositiveSmallIntegerField(
        default=1,
        validators=[MinValueValidator(1), MaxValueValidator(QUANTIDADE_AVATARES)],
    )

    class Meta:
        """Na ordem em que foram cadastrados."""

        ordering = ("id",)

    def __str__(self) -> str:
        """Nome do Integrante."""
        return self.nome
