from django.db.models import Count
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import PickupPoint, Product, Recommendation, Tag
from .serializers import (
    PickupPointSerializer,
    ProductSerializer,
    RecommendationSerializer,
    TagSerializer,
)


def parse_tags(request):
    raw = request.query_params.get("tags", "")
    return [s.strip() for s in raw.split(",") if s.strip()]


class TagViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/products/?tags=sleep,immunity&q=магний
    Товары, подходящие хотя бы под один выбранный тег; чем больше совпадений, тем выше.
    """

    serializer_class = ProductSerializer

    def get_queryset(self):
        qs = Product.objects.filter(in_stock=True).prefetch_related("tags")
        q = self.request.query_params.get("q", "").strip()
        if q:
            qs = qs.filter(name__icontains=q)
        slugs = parse_tags(self.request)
        if slugs:
            qs = (
                qs.filter(tags__slug__in=slugs)
                .annotate(match=Count("tags", distinct=True))
                .order_by("-match", "name")
            )
        return qs


class PickupPointViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PickupPoint.objects.all()
    serializer_class = PickupPointSerializer


class FeedView(APIView):
    """GET /api/feed/?tags=sleep — лента рекомендаций, отсортированная по совпадению с целями."""

    def get(self, request):
        qs = Recommendation.objects.select_related("product").prefetch_related("tags", "product__tags")
        slugs = parse_tags(request)
        if slugs:
            qs = (
                qs.filter(tags__slug__in=slugs)
                .annotate(match=Count("tags", distinct=True))
                .order_by("-match", "-created_at")
            )
        return Response(RecommendationSerializer(qs, many=True).data)
