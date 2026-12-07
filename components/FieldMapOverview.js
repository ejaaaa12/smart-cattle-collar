import { useEffect } from "react";
import { MapContainer, TileLayer, Polygon, Marker, Popup, Tooltip, useMap } from "react-leaflet";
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
function MapAutoCenter({ cattleList, disableAutoPan }) {
  const map = useMap();

  useEffect(() => {
    if (disableAutoPan) return;
    if (cattleList && cattleList.length > 0) {
      const latestCow = cattleList[0];
      if (latestCow.lat && latestCow.lng) {
        map.panTo([latestCow.lat, latestCow.lng], { animate: true });
      }
    }
  }, [cattleList, map, disableAutoPan]);

  return null;
}

// Komponen pembantu untuk otomatis fitBounds ke poligon lahan yang dipilih
function MapFitSelectedLahan({ selectedPolygon }) {
  const map = useMap();

  useEffect(() => {
    if (selectedPolygon && selectedPolygon.length >= 3) {
      const bounds = L.latLngBounds(selectedPolygon);
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [36, 36], maxZoom: 17, animate: true });
      }
    }
  }, [selectedPolygon, map]);

  return null;
}

export default function FieldMapOverview({
  polygonPoints = [],
  cattleList = [],
  lahanList = [],
  selectedLahanId = null,
  onSelectLahan = null,
  height = "350px",
}) {
  const hasMultipleLahan = Array.isArray(lahanList) && lahanList.length > 0;
  const selectedLahan = hasMultipleLahan
    ? lahanList.find((l) => String(l.id) === String(selectedLahanId)) || lahanList[0]
    : null;

  const activePolygon = selectedLahan?.koordinat?.length >= 3
    ? selectedLahan.koordinat
    : polygonPoints.length >= 3
      ? polygonPoints
      : DEFAULT_POLYGON;

  const centerPosition = activePolygon[0] || [-6.9025, 107.6205];

  return (
    <div style={{ width: "100%", height, borderRadius: "10px", overflow: "hidden" }}>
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

        {/* Mode Multi-Lahan (halaman Kelola Lahan) */}
        {hasMultipleLahan ? (
          lahanList.map((lahan) => {
            if (!lahan.koordinat || lahan.koordinat.length < 3) return null;
            const isSelected = String(lahan.id) === String(selectedLahan?.id);

            return (
              <Polygon
                key={lahan.id}
                positions={lahan.koordinat}
                pathOptions={
                  isSelected
                    ? {
                        color: "#2F5D56",
                        fillColor: "#5E8C7B",
                        fillOpacity: 0.28,
                        weight: 3,
                      }
                    : {
                        color: "#5B87A6",
                        fillColor: "#5B87A6",
                        fillOpacity: 0.1,
                        weight: 1.5,
                        dashArray: "4 4",
                      }
                }
                eventHandlers={
                  onSelectLahan
                    ? {
                        click: () => onSelectLahan(lahan.id),
                      }
                    : undefined
                }
              >
                <Tooltip sticky>{lahan.nama}</Tooltip>
              </Polygon>
            );
          })
        ) : (
          /* Mode Tunggal (default bawaan halaman lain) */
          <Polygon
            positions={activePolygon}
            pathOptions={{
              color: "#16a34a",
              fillColor: "#22c55e",
              fillOpacity: 0.18,
              weight: 2,
            }}
          />
        )}

        {hasMultipleLahan && selectedLahan?.koordinat?.length >= 3 && (
          <MapFitSelectedLahan selectedPolygon={selectedLahan.koordinat} />
        )}

        <MapAutoCenter cattleList={cattleList} disableAutoPan={hasMultipleLahan} />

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