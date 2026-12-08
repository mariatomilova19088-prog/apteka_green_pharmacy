from rest_framework import serializers

from .models import PickupPoint, Product, Recommendation, Tag


class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ["id", "name", "slug", "emoji"]


class ProductSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    match = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = Product
        fields = ["id", "name", "description", "form", "price", "emoji", "tags", "match"]


class PickupPointSerializer(serializers.ModelSerializer):
    class Meta:
        model = PickupPoint
        fields = ["id", "name", "address", "lat", "lng", "hours", "phone"]


class RecommendationSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    product = ProductSerializer(read_only=True)
    match = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = Recommendation
        fields = ["id", "title", "text", "tags", "product", "created_at", "match"]
