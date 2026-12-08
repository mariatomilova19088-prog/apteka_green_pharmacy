import { useState } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function PickupMap({ points }) {
  const [active, setActive] = useState(null);
  if (points.length === 0) return <div className="muted center">Пункты выдачи не добавлены.</div>;

  const center = [
    points.reduce((s, p) => s + p.lat, 0) / points.length,
    points.reduce((s, p) => s + p.lng, 0) / points.length,
  ];

  return (
    <div className="map-layout">
      <ul className="point-list">
        {points.map((p) => (
          <li key={p.id} className={active === p.id ? "point active" : "point"} onClick={() => setActive(p.id)}>
            <strong>{p.name}</strong>
            <div>{p.address}</div>
            {p.hours && <div className="muted">🕒 {p.hours}</div>}
            {p.phone && <div className="muted">📞 {p.phone}</div>}
          </li>
        ))}
      </ul>
      <MapContainer center={center} zoom={11} className="map" scrollWheelZoom>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {points.map((p) => (
          <CircleMarker
            key={p.id}
            center={[p.lat, p.lng]}
            radius={active === p.id ? 14 : 10}
            pathOptions={{ color: "#14532d", fillColor: "#22c55e", fillOpacity: 0.85 }}
            eventHandlers={{ click: () => setActive(p.id) }}
          >
            <Popup>
              <strong>{p.name}</strong>
              <br />
              {p.address}
              {p.hours && (
                <>
                  <br />
                  {p.hours}
                </>
              )}
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
