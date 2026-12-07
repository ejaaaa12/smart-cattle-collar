import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { useCattleTelemetry } from "../utils/useCattleTelemetry";

/* ------------------------------------------------------------------ */
/*  Konstanta desain & ambang (samakan dengan CD-2 / logika di hook)   */
/* ------------------------------------------------------------------ */
const C = {
  navy: "#10172E",
  navySoft: "#17203d",
  teal: "#2F5D56",
  sage: "#5E8C7B",
  dusty: "#5B87A6",
  sand: "#E3B766",
  terra: "#D9776A",
  lav: "#9A8FBF",
  cream: "#F4F2EC",
  line: "#e6e2d8",
  ink: "#1F2A37",
  mute: "#5b6475",
  danger: "#a6463a",
};

// Hanya label tampilan. Topic yang benar-benar dilanggan ada di utils/useCattleTelemetry.
const TOPIC_LABEL = "smartcattle/telemetry/#";

const TEMP_NORMAL = [38.0, 39.3]; // °C, CD-2 Tabel 2.2
const TEMP_FEVER = 39.4; // °C, mulai indikasi demam
const BPM_NORMAL = [50, 90]; // CD-2 Tabel 2.2
const BPM_HIGH = 100; // batas tampilan merah (sesuai logika lama)

/* ------------------------------------------------------------------ */
/*  Ikon (inline SVG, tanpa library tambahan)                          */
/* ------------------------------------------------------------------ */
const ICONS = {
  cloud: ["M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"],
  radio: [
    "M4.9 19.1C1 15.2 1 8.8 4.9 4.9",
    "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",
    "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",
    "M19.1 4.9C23 8.8 23 15.1 19.1 19",
    "M12 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4",
  ],
  vibrate: [
    "m2 8 2 2-2 2 2 2-2 2",
    "m22 8-2 2 2 2-2 2 2 2",
    "M8 8v8a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2z",
  ],
  pin: ["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z", "M12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6"],
  thermo: ["M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"],
  heart: [
    "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  ],
  activity: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  battery: ["M4 7h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z", "M22 11v2"],
  signal: [
    "M5 12.55a11 11 0 0 1 14.08 0",
    "M1.42 9a16 16 0 0 1 21.16 0",
    "M8.53 16.11a6 6 0 0 1 6.95 0",
    "M12 20h.01",
  ],
  inbox: [
    "M22 12h-6l-2 3h-4l-2-3H2",
    "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
  ],
  copy: [
    "M9 9h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z",
    "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
  ],
  pause: ["M6 4h4v16H6z", "M14 4h4v16h-4z"],
  play: ["M6 3l14 9-14 9z"],
  checkCircle: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "M22 4 12 14.01l-3-3"],
  alert: [
    "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z",
    "M12 9v4",
    "M12 17h.01",
  ],
};

function Icon({ name, size = 18, color = "currentColor", stroke = 2 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {(ICONS[name] || []).map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Util kecil                                                         */
/* ------------------------------------------------------------------ */
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : null);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function activityMeta(act) {
  const a = String(act || "").toLowerCase();
  if (/graz|rumput/.test(a)) return { color: C.sage, bg: "rgba(94,140,123,0.16)" };
  if (/walk|jalan/.test(a)) return { color: C.dusty, bg: "rgba(91,135,166,0.16)" };
  if (/stand|berdiri|diam|steady/.test(a)) return { color: "#b8872d", bg: "rgba(227,183,102,0.26)" };
  if (/lay|lying|baring/.test(a)) return { color: "#6d62a0", bg: "rgba(154,143,191,0.22)" };
  return { color: C.mute, bg: "rgba(95,107,122,0.12)" };
}

function eventTags(item) {
  const tags = [];
  if (item.geofence === "outside")
    tags.push({ t: "Keluar zona", c: "#8a6317", bg: "rgba(227,183,102,0.3)" });
  if (num(item.temp) !== null && num(item.temp) >= TEMP_FEVER)
    tags.push({ t: "Demam", c: C.danger, bg: "rgba(217,119,106,0.18)" });
  if (num(item.bpm) !== null && num(item.bpm) > BPM_HIGH)
    tags.push({ t: "BPM tinggi", c: "#5d5486", bg: "rgba(154,143,191,0.24)" });
  if (!tags.length) tags.push({ t: "Abnormal", c: C.danger, bg: "rgba(217,119,106,0.18)" });
  return tags;
}

// Pewarnaan sintaks JSON sederhana
function renderJson(str) {
  const re = /("(\\.|[^"\\])*"(\s*:)?|\b(true|false|null)\b|-?\d+(\.\d+)?([eE][+-]?\d+)?)/g;
  const out = [];
  let last = 0;
  let m;
  let k = 0;
  while ((m = re.exec(str)) !== null) {
    if (m.index > last) out.push(str.slice(last, m.index));
    const tok = m[0];
    let color = "#e3b766";
    if (tok.startsWith('"')) color = tok.endsWith(":") ? "#b7aee0" : "#a7d3c3";
    else if (/true|false|null/.test(tok)) color = "#e79a8f";
    out.push(
      <span key={k++} style={{ color }}>
        {tok}
      </span>
    );
    last = m.index + tok.length;
  }
  if (last < str.length) out.push(str.slice(last));
  return out;
}

/* ------------------------------------------------------------------ */
/*  Komponen kecil                                                     */
/* ------------------------------------------------------------------ */
function Dot({ color, pulse }) {
  return (
    <span
      className={pulse ? "iot-pulse" : undefined}
      style={{
        display: "inline-block",
        width: 9,
        height: 9,
        borderRadius: "50%",
        backgroundColor: color,
        flexShrink: 0,
      }}
    />
  );
}

function StatusCard({ title, icon, accent, tint, children }) {
  return (
    <div
      style={{
        background: tint || "#ffffff",
        padding: "14px 16px",
        borderRadius: 14,
        border: `1px solid ${C.line}`,
        borderLeft: `4px solid ${accent}`,
        boxShadow: "0 2px 8px rgba(16,23,46,0.04)",
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.mute }}>{title}</div>
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: 9,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: `${accent}22`,
            color: accent,
          }}
        >
          <Icon name={icon} size={16} />
        </span>
      </div>
      {children}
    </div>
  );
}

function RangeBar({ value, min, max, normal, high }) {
  const pos = (v) => `${(clamp(v, min, max) - min) / (max - min) * 100}%`;
  const v = num(value);
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ position: "relative", height: 8, borderRadius: 6, background: "#e9e5da" }}>
        <div
          style={{
            position: "absolute",
            left: pos(normal[0]),
            width: `${((normal[1] - normal[0]) / (max - min)) * 100}%`,
            top: 0,
            bottom: 0,
            borderRadius: 6,
            background: "rgba(94,140,123,0.45)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: pos(high),
            right: 0,
            top: 0,
            bottom: 0,
            borderRadius: "0 6px 6px 0",
            background: "rgba(217,119,106,0.4)",
          }}
        />
        {v !== null && (
          <span
            style={{
              position: "absolute",
              left: pos(v),
              top: "50%",
              width: 14,
              height: 14,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              background: C.navy,
              border: "2px solid #fff",
              boxShadow: "0 1px 4px rgba(16,23,46,0.35)",
            }}
          />
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, color: C.mute, marginTop: 5 }}>
        <span>{min}</span>
        <span>
          normal {normal[0]}–{normal[1]}
        </span>
        <span>{max}</span>
      </div>
    </div>
  );
}

function Sparkline({ data, color, min, max, height = 64 }) {
  const w = 200;
  const pts = data.filter((d) => d !== null && d !== undefined);
  if (pts.length < 2) {
    return (
      <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" style={{ width: "100%", height }}>
        <line
          x1="0"
          x2={w}
          y1={height / 2}
          y2={height / 2}
          stroke="#cfc9ba"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }
  const lo = min ?? Math.min(...pts);
  const hi = max ?? Math.max(...pts);
  const span = hi - lo || 1;
  const step = w / (pts.length - 1);
  const xy = pts.map((v, i) => [i * step, height - 6 - ((v - lo) / span) * (height - 12)]);
  const line = xy.map((p) => p.join(",")).join(" ");
  const area = `0,${height} ${line} ${w},${height}`;
  return (
    <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" style={{ width: "100%", height }}>
      <polygon points={area} fill={color} opacity="0.13" />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Skeleton({ h = 90 }) {
  return (
    <div
      className="iot-shimmer"
      style={{ height: h, borderRadius: 10, border: `1px solid ${C.line}` }}
    />
  );
}

const cardBase = {
  background: "#ffffff",
  borderRadius: 14,
  border: `1px solid ${C.line}`,
  boxShadow: "0 2px 10px rgba(16,23,46,0.04)",
};

/* ------------------------------------------------------------------ */
/*  Halaman                                                            */
/* ------------------------------------------------------------------ */
export default function MonitoringIoT() {
  const { cattleList, alerts, isConnected } = useCattleTelemetry();
  const [selectedCowId, setSelectedCowId] = useState("COW-001");
  const [isMobile, setIsMobile] = useState(false);
  const [trace, setTrace] = useState({ hist: {}, count: {} });
  const [paused, setPaused] = useState(false);
  const [frozen, setFrozen] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 900);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const activeNode =
    cattleList.find((c) => c.id === selectedCowId) || cattleList[0] || null;

  // Riwayat sesi (30 paket terakhir) untuk grafik tren & linimasa aktivitas
  useEffect(() => {
    if (!activeNode) return;
    const stamp = [
      activeNode.updatedAt,
      activeNode.temp,
      activeNode.bpm,
      activeNode.act,
      activeNode.geofence,
    ].join("|");
    setTrace((prev) => {
      const arr = prev.hist[activeNode.id] || [];
      if (arr.length && arr[arr.length - 1].stamp === stamp) return prev;
      const item = { stamp, temp: num(activeNode.temp), bpm: num(activeNode.bpm), act: activeNode.act };
      return {
        hist: { ...prev.hist, [activeNode.id]: [...arr, item].slice(-30) },
        count: { ...prev.count, [activeNode.id]: (prev.count[activeNode.id] || 0) + 1 },
      };
    });
  }, [activeNode]);

  const hist = (activeNode && trace.hist[activeNode.id]) || [];
  const packetCount = (activeNode && trace.count[activeNode.id]) || 0;

  const isOutside = activeNode?.geofence === "outside";
  const isHealthAlert = activeNode?.status === "abnormal";
  const isAlertActive = !!activeNode && (isHealthAlert || isOutside);

  const temp = num(activeNode?.temp);
  const bpm = num(activeNode?.bpm);
  const tempHigh = temp !== null && temp >= TEMP_FEVER;
  const bpmHigh = bpm !== null && bpm > BPM_HIGH;
  const bpmWarn = bpm !== null && bpm > BPM_NORMAL[1] && !bpmHigh;
  const act = activityMeta(activeNode?.act);

  const liveJson = activeNode ? JSON.stringify(activeNode, null, 2) : "";
  const shownJson = paused ? frozen : liveJson;

  const togglePause = () => {
    if (!paused) setFrozen(liveJson);
    setPaused(!paused);
  };
  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(shownJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch (e) {
      /* abaikan jika clipboard tidak tersedia */
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        minHeight: "100vh",
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
        backgroundColor: C.cream,
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      <style>{`
        @keyframes iotPulse { 0%{box-shadow:0 0 0 0 rgba(227,183,102,.65)} 70%{box-shadow:0 0 0 7px rgba(227,183,102,0)} 100%{box-shadow:0 0 0 0 rgba(227,183,102,0)} }
        @keyframes iotShimmer { 0%{background-position:-300px 0} 100%{background-position:300px 0} }
        @keyframes iotBlink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
        .iot-pulse{animation:iotPulse 1.6s infinite}
        .iot-shimmer{background:linear-gradient(90deg,#eeeadf 0%,#f8f6f0 50%,#eeeadf 100%);background-size:600px 100%;animation:iotShimmer 1.6s infinite linear}
        .iot-cursor{display:inline-block;width:7px;height:14px;background:#a7d3c3;vertical-align:-2px;margin-left:4px;animation:iotBlink 1s infinite}
        .iot-btn{cursor:pointer;transition:background .15s}
        .iot-btn:hover{background:rgba(244,242,236,.14)!important}
      `}</style>

      <Sidebar />

      <main
        style={{
          flex: 1,
          minWidth: 0,
          width: "100%",
          padding: isMobile ? "12px" : "16px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          boxSizing: "border-box",
        }}
      >
        {/* Banner */}
        <div
          style={{
            background: "linear-gradient(125deg, #10172E 0%, #1d3540 52%, #2F5D56 100%)",
            borderRadius: 14,
            padding: isMobile ? "16px" : "18px 22px",
            color: C.cream,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            border: "1px solid rgba(94,140,123,0.28)",
            boxShadow: "0 8px 22px -12px rgba(16,23,46,0.3)",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <h1 style={{ fontSize: isMobile ? 19 : 22, fontWeight: 700, margin: 0, color: "#ffffff" }}>
              Monitoring Perangkat &amp; Telemetri IoT
            </h1>
            <p style={{ fontSize: 13, color: "#cbd5e1", margin: "4px 0 0 0" }}>
              Diagnostik node kalung, status motor vibrasi, dan aliran payload EMQX Cloud
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 12,
                fontWeight: 600,
                padding: "6px 12px",
                borderRadius: 999,
                background: "rgba(244,242,236,0.1)",
                color: "#e8efe9",
              }}
            >
              <Dot color={isConnected ? "#8ab5a5" : C.terra} />
              {isConnected ? "Broker terhubung" : "Broker terputus"}
            </span>
            {cattleList.length > 0 && (
              <select
                value={activeNode?.id || ""}
                onChange={(e) => setSelectedCowId(e.target.value)}
                style={{
                  padding: "8px 14px",
                  borderRadius: 9,
                  border: "1px solid rgba(138,181,165,0.45)",
                  backgroundColor: C.navy,
                  color: C.cream,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {cattleList.map((cow) => (
                  <option key={cow.id} value={cow.id}>
                    Node: {cow.id}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* 1. Kartu status */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(auto-fit, minmax(210px, 1fr))" : "repeat(4, minmax(0, 1fr))",
            gap: 12,
          }}
        >
          <StatusCard title="Broker EMQX (WSS 8084)" icon="cloud" accent={isConnected ? C.sage : C.terra}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 17,
                fontWeight: 700,
                marginTop: 8,
                color: isConnected ? C.teal : C.danger,
              }}
            >
              <Dot color={isConnected ? C.sage : C.terra} />
              {isConnected ? "Terhubung" : "Terputus"}
            </div>
            <div style={{ fontSize: 11, color: C.mute, marginTop: 5, wordBreak: "break-all" }}>
              Topic: {TOPIC_LABEL}
            </div>
          </StatusCard>

          <StatusCard title="Status Node Kalung" icon="radio" accent={C.dusty}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 17,
                fontWeight: 700,
                marginTop: 8,
                color: activeNode ? C.navy : "#6f7a8a",
              }}
            >
              <Dot color={activeNode ? C.sage : C.sand} pulse={!activeNode} />
              {activeNode ? `${activeNode.id} · Online` : "Menunggu sinyal"}
            </div>
            <div style={{ fontSize: 11, color: C.dusty, fontWeight: 500, marginTop: 5 }}>
              Paket terakhir: {activeNode ? activeNode.updatedAt : "belum ada paket"}
            </div>
          </StatusCard>

          <StatusCard
            title="Motor Vibrasi (peringatan batas)"
            icon="vibrate"
            accent={isOutside ? C.terra : C.sage}
            tint={isOutside ? "#fffbfa" : undefined}
          >
            <div
              style={{
                fontSize: 17,
                fontWeight: 700,
                marginTop: 8,
                color: !activeNode ? "#6f7a8a" : isOutside ? C.danger : C.teal,
              }}
            >
              {!activeNode ? "Belum ada data" : isOutside ? "AKTIF · Peringatan" : "Standby"}
            </div>
            <div style={{ fontSize: 11, color: C.mute, marginTop: 5 }}>
              Pemicu: keluar zona virtual fence (GPS)
            </div>
          </StatusCard>

          <StatusCard
            title="Virtual Fencing (GPS NEO-6M)"
            icon="pin"
            accent={isOutside ? C.sand : C.lav}
            tint={isOutside ? "#fdfaf2" : undefined}
          >
            <div
              style={{
                fontSize: 17,
                fontWeight: 700,
                marginTop: 8,
                color: !activeNode ? "#6f7a8a" : isOutside ? "#8a6317" : C.teal,
              }}
            >
              {!activeNode ? "Belum ada data" : isOutside ? "Keluar batas" : "Dalam zona"}
            </div>
            <div style={{ fontSize: 11, color: C.mute, marginTop: 5 }}>
              Koordinat: {activeNode ? `${activeNode.lat}, ${activeNode.lng}` : "menunggu GPS fix"}
            </div>
          </StatusCard>
        </div>

        {/* 2. Sensor + JSON */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "minmax(0, 1fr)" : "minmax(0, 1.45fr) minmax(0, 1fr)",
            gap: 12,
          }}
        >
          {/* Kiri: sensor */}
          <div style={{ ...cardBase, padding: 18, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, gap: 8, flexWrap: "wrap" }}>
              <h3 style={{ margin: 0, fontSize: 16, color: C.navy }}>
                Pembacaan Sensor Kalung ({activeNode ? activeNode.id : "COW-001"})
              </h3>
              <span style={{ fontSize: 11.5, color: C.mute, background: C.cream, padding: "3px 10px", borderRadius: 999 }}>
                {packetCount} paket sesi ini
              </span>
            </div>

            {!activeNode ? (
              <div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "repeat(3, minmax(0, 1fr))",
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <Skeleton h={120} />
                  <Skeleton h={120} />
                  <Skeleton h={120} />
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "14px 16px",
                    borderRadius: 10,
                    background: C.cream,
                    border: `1px dashed #cfc9ba`,
                    color: C.mute,
                    fontSize: 13.5,
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(91,135,166,0.15)",
                      color: C.dusty,
                      flexShrink: 0,
                    }}
                  >
                    <Icon name="radio" size={18} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, color: C.ink }}>Menunggu paket dari kalung</div>
                    Pastikan simulasi Wokwi / perangkat ESP32 sedang berjalan dan terhubung ke broker.
                  </div>
                </div>
              </div>
            ) : (
              <div>
                {/* 3 kartu utama */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "repeat(3, minmax(0, 1fr))",
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <div style={{ padding: 14, background: C.cream, borderRadius: 10, border: `1px solid ${C.line}`, borderTop: `3px solid ${C.terra}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.mute, fontWeight: 500 }}>
                      <Icon name="thermo" size={14} color={C.terra} /> Suhu Tubuh (MLX90614)
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 700, marginTop: 4, color: tempHigh ? C.danger : C.navy }}>
                      {activeNode.temp} °C
                    </div>
                    <RangeBar value={temp} min={36} max={42} normal={TEMP_NORMAL} high={TEMP_FEVER} />
                  </div>

                  <div style={{ padding: 14, background: C.cream, borderRadius: 10, border: `1px solid ${C.line}`, borderTop: `3px solid ${C.lav}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.mute, fontWeight: 500 }}>
                      <Icon name="heart" size={14} color={C.lav} /> Detak Jantung (MAX30102)
                    </div>
                    <div
                      style={{
                        fontSize: 24,
                        fontWeight: 700,
                        marginTop: 4,
                        color: bpmHigh ? C.danger : bpmWarn ? "#8a6317" : C.navy,
                      }}
                    >
                      {activeNode.bpm} BPM
                    </div>
                    <RangeBar value={bpm} min={30} max={130} normal={BPM_NORMAL} high={BPM_HIGH} />
                  </div>

                  <div style={{ padding: 14, background: C.cream, borderRadius: 10, border: `1px solid ${C.line}`, borderTop: `3px solid ${C.sage}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.mute, fontWeight: 500 }}>
                      <Icon name="activity" size={14} color={C.sage} /> Aktivitas (MPU6050)
                    </div>
                    <div style={{ marginTop: 12 }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "6px 14px",
                          borderRadius: 999,
                          fontSize: 15,
                          fontWeight: 700,
                          color: act.color,
                          background: act.bg,
                        }}
                      >
                        {activeNode.act || "-"}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: C.mute, marginTop: 12 }}>Klasifikasi IMU 3 sumbu</div>
                  </div>
                </div>

                {/* kartu kecil: baterai & sinyal LoRa (tampil jika data dikirim) */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "repeat(2, minmax(0, 1fr))",
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: C.cream, borderRadius: 10, border: `1px solid ${C.line}` }}>
                    <Icon name="battery" size={20} color={C.sage} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, color: C.mute }}>Baterai Li-ion 18650</div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: C.navy }}>
                        {num(activeNode.battery) !== null ? `${activeNode.battery}%` : "—"}
                      </div>
                    </div>
                    <div style={{ width: 70, height: 7, borderRadius: 5, background: "#e2ddd0", overflow: "hidden" }}>
                      <div
                        style={{
                          width: `${clamp(num(activeNode.battery) ?? 0, 0, 100)}%`,
                          height: "100%",
                          background: (num(activeNode.battery) ?? 100) < 20 ? C.terra : C.sage,
                        }}
                      />
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: C.cream, borderRadius: 10, border: `1px solid ${C.line}` }}>
                    <Icon name="signal" size={20} color={C.dusty} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, color: C.mute }}>Sinyal LoRa (RSSI / SNR)</div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: C.navy }}>
                        {num(activeNode.rssi) !== null ? `${activeNode.rssi} dBm` : "—"}
                        <span style={{ fontWeight: 500, color: C.mute, fontSize: 12.5 }}>
                          {num(activeNode.snr) !== null ? `  ·  ${activeNode.snr} dB` : ""}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* tren */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "repeat(2, minmax(0, 1fr))",
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <div style={{ padding: "10px 14px", border: `1px solid ${C.line}`, borderRadius: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.mute, marginBottom: 4 }}>
                      <span>Tren suhu</span>
                      <span style={{ color: C.terra, fontWeight: 600 }}>{hist.length} titik</span>
                    </div>
                    <Sparkline data={hist.map((h) => h.temp)} color={C.terra} min={36} max={42} />
                  </div>
                  <div style={{ padding: "10px 14px", border: `1px solid ${C.line}`, borderRadius: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.mute, marginBottom: 4 }}>
                      <span>Tren detak jantung</span>
                      <span style={{ color: "#6d62a0", fontWeight: 600 }}>{hist.length} titik</span>
                    </div>
                    <Sparkline data={hist.map((h) => h.bpm)} color={C.lav} min={30} max={130} />
                  </div>
                </div>

                {/* linimasa aktivitas */}
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 12, color: C.mute, marginBottom: 6 }}>Linimasa aktivitas (30 paket terakhir)</div>
                  <div style={{ display: "flex", gap: 2, height: 14 }}>
                    {Array.from({ length: 30 }).map((_, i) => {
                      const item = hist[hist.length - 30 + i];
                      return (
                        <span
                          key={i}
                          title={item ? item.act : ""}
                          style={{
                            flex: 1,
                            borderRadius: 3,
                            background: item ? activityMeta(item.act).color : "#e9e5da",
                            opacity: item ? 0.85 : 1,
                          }}
                        />
                      );
                    })}
                  </div>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 7, fontSize: 11, color: C.mute }}>
                    {[
                      ["Merumput", C.sage],
                      ["Berjalan", C.dusty],
                      ["Berdiri / diam", "#b8872d"],
                      ["Berbaring", "#6d62a0"],
                    ].map(([n, col]) => (
                      <span key={n} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <span style={{ width: 9, height: 9, borderRadius: 3, background: col }} />
                        {n}
                      </span>
                    ))}
                  </div>
                </div>

                {/* analisis */}
                <div
                  style={{
                    padding: 14,
                    borderRadius: 10,
                    background: isAlertActive ? "#fffbfa" : "rgba(94,140,123,0.14)",
                    border: `1px solid ${isAlertActive ? "rgba(217,119,106,0.45)" : "rgba(94,140,123,0.4)"}`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 12,
                      fontWeight: 700,
                      color: isAlertActive ? C.danger : C.teal,
                      marginBottom: 4,
                    }}
                  >
                    <Icon name={isAlertActive ? "alert" : "checkCircle"} size={15} />
                    ANALISIS SISTEM &amp; INDIKASI AWAL
                  </div>
                  <div style={{ fontSize: 13.5, color: isAlertActive ? "#7f2d24" : C.navy }}>
                    {activeNode.reason || "Kondisi fisiologis stabil dan berada di dalam zona aman."}
                  </div>
                  <div style={{ fontSize: 11, color: C.mute, marginTop: 6 }}>
                    Sistem ini hanya peringatan dini, bukan diagnosis medis.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Kanan: JSON inspector */}
          <div
            style={{
              background: C.navy,
              color: C.cream,
              padding: 18,
              borderRadius: 14,
              border: "1px solid rgba(154,143,191,0.25)",
              boxShadow: "0 2px 10px rgba(16,23,46,0.08)",
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, gap: 8, flexWrap: "wrap" }}>
              <h3 style={{ margin: 0, fontSize: 15, color: C.lav }}>Live JSON Payload Inspector</h3>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11,
                  color: paused ? C.sand : "#8ab5a5",
                  backgroundColor: paused ? "rgba(227,183,102,0.15)" : "rgba(94,140,123,0.2)",
                  padding: "3px 9px",
                  borderRadius: 6,
                }}
              >
                <Dot color={paused ? C.sand : "#8ab5a5"} />
                {paused ? "Dijeda" : "Live"} · {packetCount} paket
              </span>
            </div>

            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              <button
                className="iot-btn"
                onClick={togglePause}
                disabled={!activeNode}
                style={btnStyle(!activeNode)}
              >
                <Icon name={paused ? "play" : "pause"} size={13} /> {paused ? "Lanjut" : "Jeda"}
              </button>
              <button
                className="iot-btn"
                onClick={copyJson}
                disabled={!activeNode}
                style={btnStyle(!activeNode)}
              >
                <Icon name="copy" size={13} /> {copied ? "Tersalin" : "Salin"}
              </button>
            </div>

            <pre
              style={{
                flex: 1,
                minHeight: 160,
                maxHeight: 460,
                overflow: "auto",
                background: C.navySoft,
                padding: 14,
                borderRadius: 10,
                border: "1px solid rgba(244,242,236,0.08)",
                fontSize: 12,
                lineHeight: 1.55,
                margin: 0,
                color: "#a7d3c3",
                fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
              }}
            >
              {activeNode ? (
                renderJson(shownJson)
              ) : (
                <span style={{ color: "#8d98b3" }}>
                  {"// Menunggu payload JSON dari broker EMQX"}
                  <span className="iot-cursor" />
                </span>
              )}
            </pre>
          </div>
        </div>

        {/* 3. Log kejadian */}
        <div style={{ ...cardBase, padding: 18, overflowX: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            <h3 style={{ margin: 0, fontSize: 16, color: C.navy }}>
              Log Kejadian Abnormal &amp; Pelanggaran Geofence (10 Terbaru)
            </h3>
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                padding: "3px 10px",
                borderRadius: 999,
                color: alerts.length ? C.danger : C.teal,
                background: alerts.length ? "rgba(217,119,106,0.16)" : "rgba(94,140,123,0.16)",
              }}
            >
              {alerts.length} kejadian
            </span>
          </div>

          <table style={{ width: "100%", minWidth: 720, borderCollapse: "collapse", fontSize: 13, textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${C.line}`, color: C.mute, backgroundColor: C.cream }}>
                {["Waktu", "ID Kalung", "Suhu", "BPM", "Jenis", "Keterangan / Indikasi"].map((h) => (
                  <th key={h} style={{ padding: 10, fontWeight: 600 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {alerts.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ padding: "28px 16px", textAlign: "center" }}>
                    <div
                      style={{
                        display: "inline-flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 8,
                        color: C.mute,
                      }}
                    >
                      <span
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "rgba(94,140,123,0.16)",
                          color: C.sage,
                        }}
                      >
                        <Icon name="checkCircle" size={22} />
                      </span>
                      <span style={{ fontWeight: 600, color: C.ink }}>Semua aman</span>
                      <span style={{ fontSize: 12.5 }}>Belum ada kejadian abnormal tercatat pada sesi ini.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                alerts.map((item) => (
                  <tr key={item.uid} style={{ borderBottom: "1px solid #efece4" }}>
                    <td style={{ padding: 10, color: C.mute, whiteSpace: "nowrap" }}>{item.time}</td>
                    <td style={{ padding: 10, fontWeight: 600, color: C.navy }}>{item.id}</td>
                    <td style={{ padding: 10, fontWeight: 600, color: num(item.temp) >= TEMP_FEVER ? C.danger : C.ink }}>
                      {item.temp} °C
                    </td>
                    <td style={{ padding: 10, fontWeight: 600, color: num(item.bpm) > BPM_HIGH ? "#5d5486" : C.ink }}>
                      {item.bpm} BPM
                    </td>
                    <td style={{ padding: 10 }}>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {eventTags(item).map((t) => (
                          <span
                            key={t.t}
                            style={{
                              padding: "2px 9px",
                              borderRadius: 6,
                              fontSize: 11.5,
                              fontWeight: 600,
                              color: t.c,
                              background: t.bg,
                              whiteSpace: "nowrap",
                            }}
                          >
                            {t.t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td style={{ padding: 10, color: C.danger }}>{item.reason}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

function btnStyle(disabled) {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 12px",
    borderRadius: 8,
    border: "1px solid rgba(244,242,236,0.18)",
    background: "rgba(244,242,236,0.06)",
    color: C.cream,
    fontSize: 12,
    fontWeight: 600,
    opacity: disabled ? 0.45 : 1,
    cursor: disabled ? "not-allowed" : "pointer",
  };
}