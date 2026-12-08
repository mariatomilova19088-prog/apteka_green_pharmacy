import ProductCard from "./ProductCard.jsx";

export default function Feed({ items, loading, isFav, onFav }) {
  if (loading && items.length === 0) return <div className="muted center">Загрузка…</div>;
  if (items.length === 0) return <div className="muted center">Для выбранных целей пока нет рекомендаций.</div>;
  return (
    <div className="feed">
      {items.map((r) => (
        <article key={r.id} className="feed-item">
          <div className="tag-row">
            {r.tags.map((t) => (
              <span key={t.id} className="mini-tag">
                {t.emoji} {t.name}
              </span>
            ))}
          </div>
          <h3>{r.title}</h3>
          <p>{r.text}</p>
          {r.product && (
            <div className="feed-product">
              <div className="muted">Рекомендуем:</div>
              <ProductCard product={r.product} isFav={isFav(r.product.id)} onFav={onFav} />
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
