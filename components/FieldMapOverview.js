import { useEffect } from "react";
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Poligon default area lahan penggembalaan (mencakup BASE_LAT -6.9025, BASE_LNG 107.6205)
const DEFAULT_POLYGON = [
  [-6.9012, 107.6190],
  [-6.9012, 107.6220],
  [-6.9038, 107.6220],
  [-6.9038, 107.6190],
];

// Ikon marker dinamis (Hijau = Aman/Normal, Merah = Alert/Keluar Batas)
const createCowIcon = (isAlert) =>
  L.divIcon({
    className: "custom-cow-marker",
    html: `<div style="
      background-color: ${isAlert ? "#ef4444" : "#22c55e"};
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 3px solid #ffffff;
      box-shadow: 0 0 10px ${isAlert ? "rgba(239, 68, 68, 0.9)" : "rgba(34, 197, 94, 0.7)"};
    "></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });

// Komponen pembantu agar kamera peta otomatis menyesuaikan saat posisi sapi bergeser
function MapAutoCenter({ cattleList }) {
  const map = useMap();

  useEffect(() => {
    if (cattleList && cattleList.length > 0) {
      const latestCow = cattleList[0];
      if (latestCow.lat && latestCow.lng) {
        map.panTo([latestCow.lat, latestCow.lng], { animate: true });
      }
    }
  }, [cattleList, map]);

  return null;
}

export default function FieldMapOverview({ polygonPoints = [], cattleList = [] }) {
  const activePolygon = polygonPoints.length >= 3 ? polygonPoints : DEFAULT_POLYGON;
  const centerPosition = activePolygon[0] || [-6.9025, 107.6205];

  return (
    <div style={{ width: "100%", height: "350px", borderRadius: "8px", overflow: "hidden" }}>
      <MapContainer
        center={centerPosition}
        zoom={16}
        style={{ width: "100%", height: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Area Poligon Virtual Fencing */}
        <Polygon
          positions={activePolygon}
          pathOptions={{
            color: "#16a34a",
            fillColor: "#22c55e",
            fillOpacity: 0.18,
            weight: 2,
          }}
        />

        <MapAutoCenter cattleList={cattleList} />

        {/* Marker Posisi Sapi Real-Time dari EMQX MQTT */}
        {cattleList.map((cow) => {
          if (!cow.lat || !cow.lng) return null;
          const isAlert = cow.status === "abnormal" || cow.geofence === "outside";

          return (
            <Marker
              key={cow.id}
              position={[cow.lat, cow.lng]}
              icon={createCowIcon(isAlert)}
            >
              <Popup>
                <div style={{ minWidth: "175px", fontSize: "13px", lineHeight: "1.5" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong>{cow.id}</strong>
                    <span
                      style={{
                        padding: "2px 6px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        fontWeight: "bold",
                        background: isAlert ? "#fee2e2" : "#dcfce7",
                        color: isAlert ? "#dc2626" : "#16a34a",
                      }}
                    >
                      {isAlert ? "ALERT" : "NORMAL"}
                    </span>
                  </div>
                  <hr style={{ margin: "6px 0", borderColor: "#e2e8f0" }} />
                  <div>Suhu Tubuh: <b>{cow.temp} °C</b></div>
                  <div>Detak Jantung: <b>{cow.bpm} BPM</b></div>
                  <div>Aktivitas: <b>{cow.act}</b></div>
                  <div>
                    Zona:{" "}
                    <b style={{ color: cow.geofence === "outside" ? "#dc2626" : "#16a34a" }}>
                      {cow.geofence === "outside" ? "Keluar Batas!" : "Dalam Zona"}
                    </b>
                  </div>
                  <div style={{ fontSize: "11px", color: "#64748b", marginTop: "6px" }}>
                    Update: {cow.updatedAt}
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}