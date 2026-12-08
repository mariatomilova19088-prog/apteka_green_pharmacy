import { useEffect, useState } from "react";
import { api } from "./api";
import GoalPicker from "./components/GoalPicker.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Feed from "./components/Feed.jsx";
import PickupMap from "./components/PickupMap.jsx";

const TABS = [
  { id: "catalog", label: "Подбор товаров" },
  { id: "feed", label: "Лента рекомендаций" },
  { id: "map", label: "Пункты выдачи" },
  { id: "favorites", label: "Избранное" },
];

function useFavorites() {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("gp_favorites") || "[]");
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("gp_favorites", JSON.stringify(items));
    } catch {
      /* localStorage недоступен */
    }
  }, [items]);
  const toggle = (product) =>
    setItems((prev) =>
      prev.some((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [...prev, product]
    );
  return { items, toggle, has: (id) => items.some((p) => p.id === id) };
}

export default function App() {
  const [tab, setTab] = useState("catalog");
  const [tags, setTags] = useState([]);
  const [selected, setSelected] = useState([]);
  const [products, setProducts] = useState([]);
  const [feed, setFeed] = useState([]);
  const [points, setPoints] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const favorites = useFavorites();

  useEffect(() => {
    Promise.all([api.tags(), api.points()])
      .then(([t, p]) => {
        setTags(t);
        setPoints(p);
      })
      .catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      Promise.all([api.products(selected, search), api.feed(selected)])
        .then(([p, f]) => {
          setProducts(p);
          setFeed(f);
          setError("");
        })
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    }, 200);
    return () => clearTimeout(timer);
  }, [selected, search]);

  const toggleTag = (slug) =>
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🌿 Green Pharmacy</div>
        <nav className="tabs">
          {TABS.map((t) => (
            <button key={t.id} className={tab === t.id ? "tab active" : "tab"} onClick={() => setTab(t.id)}>
              {t.label}
              {t.id === "favorites" && favorites.items.length > 0 && (
                <span className="badge">{favorites.items.length}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      <main className="main">
        {error && <div className="error">⚠️ {error}</div>}

        {(tab === "catalog" || tab === "feed") && (
          <section className="hero">
            <h1>Чего вы хотите добиться?</h1>
            <p>Выберите цели — мы подберём подходящие товары и советы.</p>
            <GoalPicker tags={tags} selected={selected} onToggle={toggleTag} onClear={() => setSelected([])} />
          </section>
        )}

        {tab === "catalog" && (
          <>
            <input
              className="search"
              type="search"
              placeholder="Поиск по названию…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <ProductGrid
              products={products}
              loading={loading}
              selectedCount={selected.length}
              isFav={favorites.has}
              onFav={favorites.toggle}
            />
          </>
        )}

        {tab === "feed" && <Feed items={feed} loading={loading} isFav={favorites.has} onFav={favorites.toggle} />}

        {tab === "map" && <PickupMap points={points} />}

        {tab === "favorites" && (
          <>
            <h2>Избранное</h2>
            <ProductGrid
              products={favorites.items}
              loading={false}
              emptyText="Пока пусто. Нажмите ♡ на карточке товара."
              isFav={favorites.has}
              onFav={favorites.toggle}
            />
          </>
        )}
      </main>

      <footer className="footer">
        Информация носит справочный характер и не заменяет консультацию врача. Перед применением ознакомьтесь с
        инструкцией и проконсультируйтесь со специалистом.
      </footer>
    </div>
  );
}
