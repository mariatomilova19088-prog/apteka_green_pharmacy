from django.db import models


class Tag(models.Model):
    name = models.CharField("Название", max_length=60)
    slug = models.SlugField("Слаг", unique=True)
    emoji = models.CharField("Эмодзи", max_length=8, blank=True)

    class Meta:
        ordering = ["name"]
        verbose_name = "Тег (цель)"
        verbose_name_plural = "Теги (цели)"

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField("Название", max_length=150)
    description = models.TextField("Описание", blank=True)
    form = models.CharField("Форма выпуска", max_length=80, blank=True)
    price = models.DecimalField("Цена", max_digits=8, decimal_places=2)
    emoji = models.CharField("Эмодзи-иконка", max_length=8, blank=True, default="💊")
    in_stock = models.BooleanField("В наличии", default=True)
    tags = models.ManyToManyField(
        Tag, verbose_name="Теги", related_name="products", blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["name"]
        verbose_name = "Товар"
        verbose_name_plural = "Товары"

    def __str__(self):
        return self.name


class PickupPoint(models.Model):
    name = models.CharField("Название", max_length=120)
    address = models.CharField("Адрес", max_length=255)
    lat = models.FloatField("Широта")
    lng = models.FloatField("Долгота")
    hours = models.CharField("Часы работы", max_length=120, blank=True)
    phone = models.CharField("Телефон", max_length=40, blank=True)

    class Meta:
        ordering = ["name"]
        verbose_name = "Пункт выдачи"
        verbose_name_plural = "Пункты выдачи"

    def __str__(self):
        return self.name


class Recommendation(models.Model):
    title = models.CharField("Заголовок", max_length=160)
    text = models.TextField("Текст")
    tags = models.ManyToManyField(
        Tag, verbose_name="Теги", related_name="recommendations", blank=True
    )
    product = models.ForeignKey(
        Product,
        verbose_name="Связанный товар",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
    )
    created_at = models.DateTimeField("Создано", auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Рекомендация"
        verbose_name_plural = "Лента рекомендаций"

    def __str__(self):
        return self.title