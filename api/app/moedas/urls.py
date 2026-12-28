from django.urls import include, path
from django.utils.translation import gettext as _
from rest_framework import routers

from moedas import views

router = routers.DefaultRouter()
router.register(r"despesas", views.DespesaViewSet, basename="despesas")
router.register(r"receitas", views.ReceitaViewSet, basename="receitas")
router.register(r"categorias", views.CategoriaViewSet, basename="categorias")
router.register(r"movimentacoes", views.MovimentacaoViewSet, basename="movimentacoes")
router.register(r"orcamentos", views.OrcamentoViewSet, basename="orcamentos")
router.register(r"contas-bancarias", views.ContaBancariaViewSet, basename="contas-bancarias")
router.register(r"eventos", views.EventoViewSet, basename="eventos")
router.register(r"integrantes", views.IntegranteViewSet, basename="integrantes")
router.register(r"bancos", views.BancoViewSet, basename="bancos")

urlpatterns = [
    path("", include(router.urls)),
    path("dj-rest-auth/", include("dj_rest_auth.urls"), name="dj-rest-auth"),
    path("dj-rest-auth/registration/", include("dj_rest_auth.registration.urls")),
    path(
        "dj-rest-auth/social/google/",
        views.GoogleLogin.as_view(),
        name="google_login",
    ),
    path("carteira/", views.CarteiraView.as_view(), name="carteira"),
]

print(_("Welcome to my site."))
