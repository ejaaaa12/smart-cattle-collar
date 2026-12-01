import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { useCattleTelemetry } from "../utils/useCattleTelemetry";

export default function MonitoringIoT() {
  const { cattleList, alerts, isConnected } = useCattleTelemetry();
  const [selectedCowId, setSelectedCowId] = useState("COW-001");

  // Ambil data kalung yang dipilih (default ke item pertama jika COW-001 belum masuk)
  const activeNode =
    cattleList.find((c) => c.id === selectedCowId) || cattleList[0] || null;

  const isAlertActive =
    activeNode &&
    (activeNode.status === "abnormal" || activeNode.geofence === "outside");

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      <Sidebar />

      <main style={{ flex: 1, padding: "24px" }}>
        {/* Header Halaman */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div>
            <h1 style={{ fontSize: "22px", fontWeight: "bold", margin: 0 }}>
              Monitoring Perangkat & Telemetri IoT
            </h1>
            <p style={{ fontSize: "13px", color: "#64748b", margin: "4px 0 0 0" }}>
              Diagnostik node kalung, status aktuator (buzzer/vibrasi), dan aliran payload EMQX Cloud
            </p>
          </div>

          {/* Selector Node Kalung jika nantinya lebih dari 1 sapi */}
          {cattleList.length > 0 && (
            <select
              value={activeNode?.id || ""}
              onChange={(e) => setSelectedCowId(e.target.value)}
              style={{
                padding: "8px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                background: "white",
                fontSize: "13px",
                fontWeight: "600",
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

        {/* 1. Kartu Status Infrastruktur & Aktuator Kalung */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          {/* Status Broker EMQX */}
          <div
            style={{
              background: "white",
              padding: "16px",
              borderRadius: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "12px", color: "#64748b" }}>Broker EMQX (WSS 8084)</div>
            <div
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginTop: "6px",
                color: isConnected ? "#16a34a" : "#dc2626",
              }}
            >
              {isConnected ? "● CONNECTED" : "○ DISCONNECTED"}
            </div>
            <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>
              Topic: smartcattle/telemetry/#
            </div>
          </div>

          {/* Status Node Kalung */}
          <div
            style={{
              background: "white",
              padding: "16px",
              borderRadius: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "12px", color: "#64748b" }}>Status Node Kalung</div>
            <div
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginTop: "6px",
                color: activeNode ? "#0f172a" : "#94a3b8",
              }}
            >
              {activeNode ? `${activeNode.id} (ONLINE)` : "Menunggu Sinyal..."}
            </div>
            <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>
              Paket Terakhir: {activeNode ? activeNode.updatedAt : "-"}
            </div>
          </div>

          {/* Status Buzzer & Vibrasi */}
          <div
            style={{
              background: "white",
              padding: "16px",
              borderRadius: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "12px", color: "#64748b" }}>Aktuator (Buzzer 3.5kHz & Vibrasi)</div>
            <div
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginTop: "6px",
                color: isAlertActive ? "#dc2626" : "#16a34a",
              }}
            >
              {!activeNode ? "-" : isAlertActive ? "🔊 AKTIF (ALARM)" : "🔇 STANDBY (MATI)"}
            </div>
            <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>
              Pemicu: Suhu ≥39.4°C / BPM &gt;100 / Fence ≤20cm
            </div>
          </div>

          {/* Status Virtual Fencing */}
          <div
            style={{
              background: "white",
              padding: "16px",
              borderRadius: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "12px", color: "#64748b" }}>Geofence / HC-SR04</div>
            <div
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginTop: "6px",
                color:
                  activeNode?.geofence === "outside"
                    ? "#ea580c"
                    : activeNode
                    ? "#16a34a"
                    : "#94a3b8",
              }}
            >
              {!activeNode
                ? "-"
                : activeNode.geofence === "outside"
                ? "⚠️ KELUAR BATAS"
                : "✅ DALAM ZONA"}
            </div>
            <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>
              Koordinat: {activeNode ? `${activeNode.lat}, ${activeNode.lng}` : "-"}
            </div>
          </div>
        </div>

        {/* 2. Panel Detail Pembacaan Sensor & Analisis Klinis */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 1fr",
            gap: "20px",
            marginBottom: "24px",
          }}
        >
          {/* Kiri: Parameter Sensor Real-Time */}
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ margin: "0 0 16px 0", fontSize: "16px" }}>
              Pembacaan Sensor Kalung ({activeNode ? activeNode.id : "COW-001"})
            </h3>

            {!activeNode ? (
              <div style={{ padding: "24px", textAlign: "center", color: "#94a3b8", fontSize: "14px" }}>
                Belum ada data telemetri masuk. Pastikan simulasi Wokwi / perangkat ESP32 sedang berjalan.
              </div>
            ) : (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "16px" }}>
                  <div style={{ padding: "14px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>Suhu Tubuh (DHT22)</div>
                    <div
                      style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        marginTop: "4px",
                        color: activeNode.temp >= 39.4 ? "#dc2626" : "#0f172a",
                      }}
                    >
                      {activeNode.temp} °C
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
                      Normal: 38.0 – 39.3 °C
                    </div>
                  </div>

                  <div style={{ padding: "14px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>Detak Jantung (BPM)</div>
                    <div
                      style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        marginTop: "4px",
                        color: activeNode.bpm > 100 ? "#dc2626" : "#0f172a",
                      }}
                    >
                      {activeNode.bpm} BPM
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
                      Normal: 48 – 84 BPM
                    </div>
                  </div>

                  <div style={{ padding: "14px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>Aktivitas (MPU-6050)</div>
                    <div style={{ fontSize: "16px", fontWeight: "bold", marginTop: "8px", color: "#0f172a" }}>
                      {activeNode.act}
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b", marginTop: "6px" }}>
                      Klasifikasi IMU 3-Axis
                    </div>
                  </div>
                </div>

                {/* Kotak Hasil Analisis / Diagnosa Otomatis */}
                <div
                  style={{
                    padding: "14px",
                    borderRadius: "8px",
                    background: isAlertActive ? "#fef2f2" : "#f0fdf4",
                    border: `1px solid ${isAlertActive ? "#fecaca" : "#bbf7d0"}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: "bold",
                      color: isAlertActive ? "#991b1b" : "#166534",
                      marginBottom: "4px",
                    }}
                  >
                    ANALISIS SISTEM & INDIKASI KLINIS:
                  </div>
                  <div style={{ fontSize: "14px", color: isAlertActive ? "#7f1d1d" : "#14532d" }}>
                    {activeNode.reason || "Kondisi fisiologis stabil & berada di dalam zona aman."}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Kanan: Raw JSON Payload Inspector (Untuk Debugging IoT) */}
          <div
            style={{
              background: "#0f172a",
              color: "#e2e8f0",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ margin: 0, fontSize: "15px", color: "#38bdf8" }}>
                Live JSON Payload Inspector
              </h3>
              <span style={{ fontSize: "11px", color: "#94a3b8" }}>Interval: 3s</span>
            </div>

            <pre
              style={{
                flex: 1,
                background: "#1e293b",
                padding: "14px",
                borderRadius: "8px",
                fontSize: "12px",
                lineHeight: "1.5",
                overflowX: "auto",
                margin: 0,
                color: "#a7f3d0",
              }}
            >
              {activeNode
                ? JSON.stringify(activeNode, null, 2)
                : "// Menunggu payload JSON dari broker EMQX..."}
            </pre>
          </div>
        </div>

        {/* 3. Tabel Riwayat Event Peringatan (Alert Log) */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ margin: "0 0 12px 0", fontSize: "16px" }}>
            Log Kejadian Abnormal & Pelanggaran Geofence (10 Terbaru)
          </h3>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e2e8f0", color: "#475569" }}>
                <th style={{ padding: "10px" }}>Waktu</th>
                <th style={{ padding: "10px" }}>ID Kalung</th>
                <th style={{ padding: "10px" }}>Suhu</th>
                <th style={{ padding: "10px" }}>BPM</th>
                <th style={{ padding: "10px" }}>Zona</th>
                <th style={{ padding: "10px" }}>Keterangan / Indikasi</th>
              </tr>
            </thead>
            <tbody>
              {alerts.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ padding: "16px", textAlign: "center", color: "#94a3b8" }}>
                    Belum ada kejadian abnormal tercatat pada sesi ini.
                  </td>
                </tr>
              ) : (
                alerts.map((item) => (
                  <tr key={item.uid} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "10px", color: "#64748b" }}>{item.time}</td>
                    <td style={{ padding: "10px", fontWeight: "600" }}>{item.id}</td>
                    <td style={{ padding: "10px", fontWeight: "600", color: "#dc2626" }}>{item.temp} °C</td>
                    <td style={{ padding: "10px", fontWeight: "600" }}>{item.bpm} BPM</td>
                    <td style={{ padding: "10px" }}>
                      {item.geofence === "outside" ? "Keluar Batas" : "Dalam Zona"}
                    </td>
                    <td style={{ padding: "10px", color: "#991b1b" }}>{item.reason}</td>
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