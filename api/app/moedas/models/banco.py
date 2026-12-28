from decimal import Decimal

from django.db import models, transaction

BANCOS_CHOICES = [
    ("001", "Banco do Brasil"),
    ("033", "Santander"),
    ("104", "Caixa Econômica Federal"),
    ("237", "Bradesco"),
    ("341", "Itaú Unibanco"),
    ("399", "HSBC"),
    ("745", "Citibank"),
    ("756", "Bancoob"),
    ("104", "Caixa Econômica Federal"),
    ("070", "Banco Inter"),
]


class Banco(models.Model):
    """Modelo para representar um banco."""

    ispb = models.CharField(
        max_length=8,
        unique=True,
        help_text="Identificador do Sistema de Pagamentos Brasileiro",
    )
    nome = models.CharField(max_length=200)
    abreviacao = models.CharField(max_length=100)
    foto = models.ImageField(
        upload_to="bancos/",
        null=True,
        blank=True,
        help_text="Foto do banco, opcional.",
    )

    def __str__(self) -> str:
        """Retorna o nome do banco."""
        return self.nome


class ContaBancaria(models.Model):
    """É uma representação simbólica de uma conta bancária do usuário.

    Serve para imitar uma conta bancária real, onde o usuário pode
    registrar transações financeiras, como depósitos e saques.
    """

    user = models.ForeignKey("auth.User", on_delete=models.CASCADE)
    apelido = models.CharField(max_length=50)
    nome = models.CharField(
        max_length=100,
        choices=BANCOS_CHOICES,
        default="001",
        blank=True,
    )
    banco = models.ForeignKey(
        "Banco",
        on_delete=models.CASCADE,
        related_name="contas_bancarias",
        null=True,
        blank=False,
    )
    saldo = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal("0.00"))

    ativo = models.BooleanField(default=True)
    principal = models.BooleanField(
        default=False,
        help_text="Conta que já vem escolhida nos formulários de movimentação",
    )
    criado_em = models.DateTimeField(auto_now=True)

    class Meta:
        """Meta informações do modelo."""

        constraints = (
            models.UniqueConstraint(
                fields=["user"],
                condition=models.Q(principal=True),
                name="uma_conta_principal_por_usuario",
            ),
        )

    def __str__(self) -> str:
        """Retorna uma representação legível da conta bancária."""
        return f"{self.apelido} - {self.nome}"

    def save(self, *args: object, **kwargs: object) -> None:
        """Garante uma, e só uma, conta principal por usuário.

        A primeira conta do usuário já nasce principal. Marcar outra como
        principal tira a marca da anterior.
        """
        with transaction.atomic():
            outras = ContaBancaria.objects.filter(user_id=self.user_id).exclude(pk=self.pk)
            if not self.principal and not outras.filter(principal=True).exists():
                self.principal = True
            if self.principal:
                outras.filter(principal=True).update(principal=False)
            super().save(*args, **kwargs)

    def delete(self, *args: object, **kwargs: object) -> tuple[int, dict[str, int]]:
        """Ao excluir a conta principal, a conta mais antiga que sobrar assume."""
        with transaction.atomic():
            era_principal = self.principal
            resultado = super().delete(*args, **kwargs)
            if era_principal:
                proxima = ContaBancaria.objects.filter(user_id=self.user_id).order_by("id").first()
                if proxima:
                    proxima.principal = True
                    proxima.save(update_fields=["principal"])
            return resultado
