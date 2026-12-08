export default function ProductCard({ product, isFav, onFav, showMatch }) {
  return (
    <article className="card">
      <div className="card-top">
        <div className="card-emoji">{product.emoji}</div>
        <button
          className={isFav ? "fav active" : "fav"}
          onClick={() => onFav(product)}
          aria-label={isFav ? "Убрать из избранного" : "В избранное"}
          title={isFav ? "Убрать из избранного" : "В избранное"}
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>
      <h3>{product.name}</h3>
      {product.form && <div className="muted">{product.form}</div>}
      <p className="desc">{product.description}</p>
      <div className="tag-row">
        {product.tags.map((t) => (
          <span key={t.id} className="mini-tag">
            {t.emoji} {t.name}
          </span>
        ))}
      </div>
      <div className="card-bottom">
        <strong className="price">{Number(product.price).toLocaleString("ru-RU")} ₽</strong>
        {showMatch && product.match > 0 && <span className="match">совпадений: {product.match}</span>}
      </div>
    </article>
  );
}
