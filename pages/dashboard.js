import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Sidebar from "../components/Sidebar";
import { dummyCattle, initialLahan } from "../data/dummyData";
import { useRouter } from "next/router";
import {
  LuTriangleAlert,
  LuMapPin,
  LuRadio,
  LuArrowUpRight,
  LuThermometer,
  LuShieldAlert,
  LuCircleCheck,
} from "react-icons/lu";
import { GiCow } from "react-icons/gi";
import { hitungLuasHektar } from "../utils/geo";

const FieldMapOverview = dynamic(() => import("../components/FieldMapOverview"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        height: "420px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F4F2EC",
        borderRadius: "12px",
        color: "#5b6475",
        fontSize: "14px",
      }}
    >
      Memuat peta spasial ternak...
    </div>
  ),
});

export default function Dashboard() {
  const router = useRouter();
  const [role, setRole] = useState("petugas");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole) setRole(savedRole);

    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const abnormal = dummyCattle.filter((c) => c.status === "abnormal");
  const normalCount = dummyCattle.length - abnormal.length;
  const totalLuas = initialLahan.reduce((sum, l) => sum + hitungLuasHektar(l.koordinat), 0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        minHeight: "100vh",
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
        backgroundColor: "#F4F2EC",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      <Sidebar />

      <main
        style={{
          flex: 1,
          minWidth: 0,
          width: "100%",
          padding: isMobile ? "12px" : "16px 18px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          boxSizing: "border-box",
        }}
      >
        {/* TOP HEADER BANNER: Biru Tua (#10172E) ke Hijau Teal Tua (#2F5D56) */}
        <div
          style={{
            background: "linear-gradient(125deg, #10172E 0%, #1d3540 52%, #2F5D56 100%)",
            borderRadius: "14px",
            padding: isMobile ? "16px" : "18px 22px",
            color: "#F4F2EC",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            width: "100%",
            border: "1px solid rgba(94, 140, 123, 0.28)",
            boxShadow: "0 8px 22px -12px rgba(16, 23, 46, 0.3)",
            boxSizing: "border-box",
          }}
        >
          <div style={{ minWidth: 0, flex: "1 1 260px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", flexWrap: "wrap" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  backgroundColor: "rgba(94, 140, 123, 0.22)",
                  border: "1px solid rgba(138, 181, 165, 0.45)",
                  color: "#a7d3c3",
                  fontSize: "10.5px",
                  fontWeight: 700,
                  padding: "2px 9px",
                  borderRadius: "999px",
                  textTransform: "uppercase",
                  letterSpacing: "0.3px",
                }}
              >
                <LuRadio size={12} /> Gateway LoRa Online
              </span>
              <span
                style={{
                  fontSize: "11.5px",
                  color: "#e2e8f0",
                  backgroundColor: "rgba(154, 143, 191, 0.18)",
                  border: "1px solid rgba(154, 143, 191, 0.32)",
                  padding: "2px 9px",
                  borderRadius: "999px",
                }}
              >
                Mode Akses: <strong style={{ color: "#ffffff", textTransform: "capitalize" }}>{role}</strong>
              </span>
            </div>

            <h1 style={{ fontSize: isMobile ? "20px" : "23px", fontWeight: 700, margin: 0, letterSpacing: "-0.3px", color: "#ffffff" }}>
              Dashboard Pemantauan Ternak
            </h1>
            <p style={{ fontSize: "13px", color: "#cbd5e1", margin: "3px 0 0" }}>
              Ringkasan kondisi fisiologis dan sebaran spasial ternak secara real-time.
            </p>
          </div>

          <Link
            href="/sapi"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              backgroundColor: "#5E8C7B",
              color: "#ffffff",
              padding: "9px 15px",
              borderRadius: "9px",
              textDecoration: "none",
              fontSize: "12.5px",
              fontWeight: 600,
              boxShadow: "0 4px 12px rgba(16, 23, 46, 0.22)",
              whiteSpace: "nowrap",
            }}
          >
            Lihat Semua Sapi <LuArrowUpRight size={15} />
          </Link>
        </div>

        {/* 3 KARTU STATISTIK (Biru Dusty, Terakota, Hijau Sage) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "minmax(0, 1fr)" : "repeat(3, minmax(0, 1fr))",
            gap: "12px",
            width: "100%",
          }}
        >
          {/* KARTU 1: TOTAL SAPI (Aksen Biru Dusty #5B87A6) */}
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "14px",
              padding: "16px 18px",
              border: "1px solid #e6e2d8",
              borderLeft: "4px solid #5B87A6",
              boxShadow: "0 2px 8px rgba(16, 23, 46, 0.03)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              minWidth: 0,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: "12px", fontWeight: 600, color: "#5b6475" }}>Total Ternak Terdaftar</span>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "#10172E", marginTop: "3px", lineHeight: 1.15 }}>
                {dummyCattle.length} <span style={{ fontSize: "13px", fontWeight: 500, color: "#5b6475" }}>Ekor</span>
              </div>
              <span style={{ fontSize: "11.5px", color: "#5B87A6", fontWeight: 600 }}>
                {normalCount} ekor dalam kondisi normal
              </span>
            </div>

            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                backgroundColor: "rgba(91, 135, 166, 0.16)",
                color: "#5B87A6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <GiCow size={25} />
            </div>
          </div>

          {/* KARTU 2: KONDISI ABNORMAL (Aksen Terakota #D9776A / Hijau Sage #5E8C7B) */}
          <div
            style={{
              backgroundColor: abnormal.length > 0 ? "#fffbfa" : "#ffffff",
              borderRadius: "14px",
              padding: "16px 18px",
              border: abnormal.length > 0 ? "1px solid rgba(217, 119, 106, 0.45)" : "1px solid #e6e2d8",
              borderLeft: abnormal.length > 0 ? "4px solid #D9776A" : "4px solid #5E8C7B",
              boxShadow: "0 2px 8px rgba(16, 23, 46, 0.03)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              minWidth: 0,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: "12px", fontWeight: 600, color: abnormal.length > 0 ? "#a6463a" : "#5b6475" }}>
                Kondisi Abnormal
              </span>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                  color: abnormal.length > 0 ? "#a6463a" : "#10172E",
                  marginTop: "3px",
                  lineHeight: 1.15,
                }}
              >
                {abnormal.length} <span style={{ fontSize: "13px", fontWeight: 500 }}>Ekor</span>
              </div>
              <span style={{ fontSize: "11.5px", color: abnormal.length > 0 ? "#D9776A" : "#2F5D56", fontWeight: 600 }}>
                {abnormal.length > 0 ? "Memerlukan pengecekan segera" : "Semua ternak terpantau aman"}
              </span>
            </div>

            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                backgroundColor: abnormal.length > 0 ? "rgba(217, 119, 106, 0.18)" : "rgba(94, 140, 123, 0.16)",
                color: abnormal.length > 0 ? "#D9776A" : "#5E8C7B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {abnormal.length > 0 ? <LuTriangleAlert size={23} /> : <LuCircleCheck size={23} />}
            </div>
          </div>

          {/* KARTU 3: TOTAL LUAS LAHAN (Aksen Hijau Sage #5E8C7B) */}
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "14px",
              padding: "16px 18px",
              border: "1px solid #e6e2d8",
              borderLeft: "4px solid #5E8C7B",
              boxShadow: "0 2px 8px rgba(16, 23, 46, 0.03)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              minWidth: 0,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: "12px", fontWeight: 600, color: "#5b6475" }}>Total Luas Lahan</span>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "#10172E", marginTop: "3px", lineHeight: 1.15 }}>
                {totalLuas.toFixed(2)} <span style={{ fontSize: "14px", fontWeight: 600, color: "#2F5D56" }}>ha</span>
              </div>
              <span style={{ fontSize: "11.5px", color: "#5b6475" }}>
                {initialLahan.length} zona virtual fencing aktif
              </span>
            </div>

            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                backgroundColor: "rgba(94, 140, 123, 0.16)",
                color: "#2F5D56",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <LuMapPin size={23} />
            </div>
          </div>
        </div>

        {/* GRID BAWAH: PETA LOKASI & PANEL PERLU PERHATIAN */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "minmax(0, 1fr)" : "minmax(0, 2.15fr) minmax(280px, 1fr)",
            gap: "12px",
            alignItems: "stretch",
            flex: 1,
            width: "100%",
          }}
        >
          {/* PANEL KIRI: PETA LOKASI SAPI */}
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "14px",
              padding: "16px 18px",
              border: "1px solid #e6e2d8",
              boxShadow: "0 2px 10px rgba(16, 23, 46, 0.03)",
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", gap: "8px", flexWrap: "wrap" }}>
              <div style={{ minWidth: 0 }}>
                <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#10172E", margin: 0 }}>
                  Peta Lokasi &amp; Zona Virtual Fencing
                </h2>
                <p style={{ fontSize: "12px", color: "#5b6475", margin: "2px 0 0" }}>
                  Sebaran koordinat GPS node kalung terhadap poligon area penggembalaan
                </p>
              </div>

              <Link
                href="/lahan"
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#10172E",
                  backgroundColor: "rgba(154, 143, 191, 0.2)",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  border: "1px solid rgba(154, 143, 191, 0.45)",
                  whiteSpace: "nowrap",
                }}
              >
                Kelola Lahan →
              </Link>
            </div>

            <div style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid #dcd7cb", width: "100%", flex: 1, minHeight: "400px" }}>
              <FieldMapOverview />
            </div>
          </div>

          {/* PANEL KANAN: PERLU PERHATIAN */}
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "14px",
              padding: "16px 18px",
              border: "1px solid #e6e2d8",
              boxShadow: "0 2px 10px rgba(16, 23, 46, 0.03)",
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", gap: "8px" }}>
              <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#10172E", margin: 0 }}>
                Perlu Perhatian
              </h2>
              {abnormal.length > 0 && (
                <span
                  style={{
                    backgroundColor: "rgba(217, 119, 106, 0.18)",
                    color: "#a6463a",
                    fontSize: "11px",
                    fontWeight: 700,
                    padding: "2px 9px",
                    borderRadius: "999px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {abnormal.length} Peringatan
                </span>
              )}
            </div>

            {abnormal.length === 0 ? (
              <div style={{ textAlign: "center", padding: "28px 14px", backgroundColor: "#F4F2EC", borderRadius: "10px", color: "#5b6475", fontSize: "13px" }}>
                Tidak ada peringatan anomali saat ini.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {abnormal.map((cattle) => {
                  const suhuVal = cattle.suhu ?? cattle.temperature;
                  const isFever = suhuVal >= 39.5;
                  return (
                    <div
                      key={cattle.id}
                      onClick={() => router.push("/sapi")}
                      style={{
                        cursor: "pointer",
                        padding: "12px 14px",
                        borderRadius: "10px",
                        backgroundColor: isFever ? "#fffbfa" : "#fdfaf2",
                        border: isFever
                          ? "1px solid rgba(217, 119, 106, 0.45)"
                          : "1px solid rgba(227, 183, 102, 0.55)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px", gap: "6px", flexWrap: "wrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
                          <span
                            style={{
                              width: "26px",
                              height: "26px",
                              borderRadius: "7px",
                              backgroundColor: isFever
                                ? "rgba(217, 119, 106, 0.18)"
                                : "rgba(227, 183, 102, 0.28)",
                              color: isFever ? "#D9776A" : "#9c7224",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {isFever ? <LuThermometer size={15} /> : <LuShieldAlert size={15} />}
                          </span>
                          <strong style={{ fontSize: "13.5px", color: "#10172E" }}>
                            {cattle.nama || cattle.name || `Sapi #${cattle.id}`}
                          </strong>
                        </div>

                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 700,
                            padding: "2px 8px",
                            borderRadius: "6px",
                            backgroundColor: isFever ? "#D9776A" : "#E3B766",
                            color: isFever ? "#ffffff" : "#10172E",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {suhuVal ? `${suhuVal}°C • ` : ""}{cattle.aktivitas || cattle.activity || "Abnormal"}
                        </span>
                      </div>

                      <p style={{ fontSize: "12.5px", color: "#5b6475", lineHeight: 1.45, margin: 0 }}>
                        {cattle.catatan || cattle.keterangan || cattle.alert || "Terdeteksi parameter di luar batas normal."}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}