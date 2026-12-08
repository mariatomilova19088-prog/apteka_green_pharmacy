from django.contrib import admin

from .models import PickupPoint, Product, Recommendation, Tag


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "emoji")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "price", "in_stock")
    list_filter = ("in_stock", "tags")
    search_fields = ("name",)
    filter_horizontal = ("tags",)


@admin.register(PickupPoint)
class PickupPointAdmin(admin.ModelAdmin):
    list_display = ("name", "address", "hours")


@admin.register(Recommendation)
class RecommendationAdmin(admin.ModelAdmin):
    list_display = ("title", "product", "created_at")
    filter_horizontal = ("tags",)
