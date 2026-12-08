import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, loading, selectedCount = 0, isFav, onFav, emptyText }) {
  if (loading && products.length === 0) return <div className="muted center">Загрузка…</div>;
  if (products.length === 0) return <div className="muted center">{emptyText || "Ничего не найдено."}</div>;
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} isFav={isFav(p.id)} onFav={onFav} showMatch={selectedCount > 1} />
      ))}
    </div>
  );
}
