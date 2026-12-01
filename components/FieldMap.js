import { useState, useMemo, useRef, useEffect } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { dummyCattle } from '../data/dummyData';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function ClickCatcher({ onMapClick }) {
    useMapEvents({
        click(e) {
            onMapClick([e.latlng.lat, e.latlng.lng]);
        },
    });
    return null;
}

// Komponen kecil untuk menggerakkan peta ke lokasi hasil pencarian.
// Harus di dalam <MapContainer> supaya bisa akses instance peta lewat useMap().
// Pakai useEffect supaya flyTo cuma jalan sekali tiap ada lokasi baru,
// bukan berulang setiap kali komponen re-render (misal saat nambah titik polygon).
function FlyToLocation({ position }) {
    const map = useMap();
    useEffect(() => {
        if (position) {
            map.flyTo(position, 16, { duration: 1.2 });
        }
    }, [position, map]);
    return null;
}

function SearchBox({ onLocationFound }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const debounceRef = useRef(null);

    function handleChange(e) {
        const value = e.target.value;
        setQuery(value);

        if (debounceRef.current) clearTimeout(debounceRef.current);
        if (value.trim().length < 3) {
            setResults([]);
            return;
        }

        // Debounce 500ms supaya tidak spam request tiap ketikan
        debounceRef.current = setTimeout(async () => {
            setLoading(true);
            try {
                const res = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(value)}&limit=5`
                );
                const data = await res.json();
                setResults(data);
            } catch (err) {
                console.error('Gagal mencari lokasi:', err);
            } finally {
                setLoading(false);
            }
        }, 500);
    }

    function handleSelect(item) {
        onLocationFound([parseFloat(item.lat), parseFloat(item.lon)]);
        setQuery(item.display_name);
        setResults([]);
    }

    return (
        // Geser left ke 54px agar tidak ketutup tombol zoom (+/-) Leaflet di pojok kiri atas
        <div className="map-search-box" style={{ left: '54px', zIndex: 1000 }}>
            <input
                type="text"
                placeholder="Cari nama jalan atau tempat..."
                value={query}
                onChange={handleChange}
            />
            {loading && <div className="map-search-loading">Mencari...</div>}
            {results.length > 0 && (
                <div className="map-search-results">
                    {results.map((item, idx) => (
                        <div
                            key={idx}
                            className="map-search-result-item"
                            onClick={() => handleSelect(item)}
                        >
                            {item.display_name}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

function isInside(point, polygon) {
    const [x, y] = point;
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i];
        const [xj, yj] = polygon[j];
        const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
        if (intersect) inside = !inside;
    }
    return inside;
}

export default function FieldMap({ editable = false, initialPoints = [], onSave }) {
    const [points, setPoints] = useState(initialPoints);
    const [flyTarget, setFlyTarget] = useState(null);
    const center = [-6.9025, 107.6205];

    function handleMapClick(latlng) {
        if (!editable) return;
        setPoints((prev) => [...prev, latlng]);
    }

    function handleLocationFound(latlng) {
        setFlyTarget(latlng);
    }

    const cattleWithStatus = useMemo(() => {
        if (points.length < 3) return dummyCattle;
        return dummyCattle.map((c) => ({
            ...c,
            insideZone: isInside([c.lat, c.lng], points),
        }));
    }, [points]);

    return (
        <div>
            <div style={{ position: 'relative' }}>
                {editable && <SearchBox onLocationFound={handleLocationFound} />}

                <MapContainer center={center} zoom={15} style={{ height: '400px', borderRadius: '12px' }}>
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; OpenStreetMap contributors'
                    />
                    {editable && <ClickCatcher onMapClick={handleMapClick} />}
                    {flyTarget && <FlyToLocation position={flyTarget} />}
                    {points.length >= 3 && <Polygon positions={points} pathOptions={{ color: '#16a34a', fillOpacity: 0.2 }} />}
                    {cattleWithStatus.map((c) => (
                        <Marker key={c.id} position={[c.lat, c.lng]}>
                            <Popup>
                                <b>{c.name}</b><br />
                                {c.insideZone === false ? '🔴 Di luar zona!' : '🟢 Dalam zona'}
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>

            {editable && (
                <div className="map-toolbar" style={{ marginTop: 10 }}>
                    <span style={{ fontSize: 13, color: '#666' }}>{points.length} titik ditandai</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn secondary" onClick={() => setPoints([])}>Reset</button>
                        <button
                            className="btn"
                            disabled={points.length < 3}
                            onClick={() => onSave(points)}
                        >
                            Simpan Lahan
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}