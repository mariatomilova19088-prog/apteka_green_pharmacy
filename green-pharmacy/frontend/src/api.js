async function get(path) {
  const res = await fetch(`/api${path}`);
  if (!res.ok) throw new Error(`Ошибка ${res.status} при запросе ${path}`);
  return res.json();
}

const qs = (slugs, extra = {}) => {
  const p = new URLSearchParams();
  if (slugs.length) p.set("tags", slugs.join(","));
  Object.entries(extra).forEach(([k, v]) => v && p.set(k, v));
  const s = p.toString();
  return s ? `?${s}` : "";
};

export const api = {
  tags: () => get("/tags/"),
  products: (slugs, q) => get(`/products/${qs(slugs, { q })}`),
  feed: (slugs) => get(`/feed/${qs(slugs)}`),
  points: () => get("/pickup-points/"),
};
