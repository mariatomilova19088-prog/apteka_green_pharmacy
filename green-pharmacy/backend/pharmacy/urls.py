from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import FeedView, PickupPointViewSet, ProductViewSet, TagViewSet

router = DefaultRouter()
router.register("tags", TagViewSet, basename="tag")
router.register("products", ProductViewSet, basename="product")
router.register("pickup-points", PickupPointViewSet, basename="pickuppoint")

urlpatterns = [
    path("feed/", FeedView.as_view()),
    path("", include(router.urls)),
]
