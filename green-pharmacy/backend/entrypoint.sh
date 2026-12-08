#!/bin/sh
set -e

echo "==> Применяю миграции"
python manage.py migrate --noinput

echo "==> Собираю статику"
python manage.py collectstatic --noinput

echo "==> Загружаю демо-данные"
python manage.py seed

if [ -n "$DJANGO_SUPERUSER_USERNAME" ] && [ -n "$DJANGO_SUPERUSER_PASSWORD" ]; then
  echo "==> Создаю администратора (если его нет)"
  python manage.py createsuperuser --noinput \
    --username "$DJANGO_SUPERUSER_USERNAME" \
    --email "${DJANGO_SUPERUSER_EMAIL:-admin@example.com}" 2>/dev/null || true
fi

echo "==> Запускаю gunicorn"
exec gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3
