import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCattleTelemetry } from "../utils/useCattleTelemetry";

export default function Sidebar() {
  const router = useRouter();
  const { isConnected, alerts } = useCattleTelemetry();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const menuItems = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: "📊",
    },
    {
      label: "Monitoring IoT",
      href: "/iot",
      icon: "📡",
      showLiveDot: true,
    },
    {
      label: "Data Sapi",
      href: "/sapi",
      icon: "🐄",
    },
    {
      label: "Area Lahan",
      href: "/lahan",
      icon: "🗺️",
    },
  ];

  const isActive = (href) =>
    router.pathname === href || router.pathname.startsWith(`${href}/`);

  return (
    <aside
      style={{
        width: isMobile ? "100%" : "235px",
        background: "#10172E",
        color: "#F4F2EC",
        display: "flex",
        flexDirection: isMobile ? "row" : "column",
        justifyContent: "space-between",
        alignItems: isMobile ? "center" : "stretch",
        padding: isMobile ? "10px 12px" : "20px 14px",
        minHeight: isMobile ? "auto" : "100vh",
        flexShrink: 0,
        borderRight: isMobile ? "none" : "1px solid rgba(244, 242, 236, 0.08)",
        borderBottom: isMobile ? "1px solid rgba(244, 242, 236, 0.08)" : "none",
        overflowX: isMobile ? "auto" : "visible",
        gap: isMobile ? "10px" : "0",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: isMobile ? "flex" : "block",
          alignItems: "center",
          gap: "10px",
          flex: isMobile ? "1 1 auto" : "none",
        }}
      >
        {/* Logo & Judul Aplikasi */}
        <div
          style={{
            padding: isMobile ? "0 8px 0 0" : "6px 10px 18px 10px",
            borderBottom: isMobile ? "none" : "1px solid rgba(244, 242, 236, 0.1)",
            marginBottom: isMobile ? "0" : "16px",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: isMobile ? "15px" : "16.5px",
              fontWeight: 700,
              color: "#8AB5A5",
              letterSpacing: "-0.2px",
            }}
          >
            Smart Cattle Collar
          </div>
          {!isMobile && (
            <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "3px" }}>
              Panel Petugas Lapangan
            </div>
          )}
        </div>

        {/* Daftar Menu Navigasi */}
        <nav
          style={{
            display: "flex",
            flexDirection: isMobile ? "row" : "column",
            gap: "6px",
            flexWrap: "nowrap",
          }}
        >
          {menuItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: isMobile ? "8px 10px" : "10px 12px",
                  borderRadius: "9px",
                  textDecoration: "none",
                  fontSize: "13.5px",
                  fontWeight: active ? "600" : "400",
                  background: active ? "rgba(94, 140, 123, 0.2)" : "transparent",
                  color: active ? "#F4F2EC" : "#CBD5E1",
                  borderLeft: !isMobile && active ? "3px solid #5E8C7B" : "3px solid transparent",
                  borderBottom: isMobile && active ? "2px solid #5E8C7B" : "none",
                  transition: "all 0.15s ease",
                  whiteSpace: "nowrap",
                  gap: "8px",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </span>

                {/* Titik indikator status EMQX pada menu Monitoring IoT */}
                {item.showLiveDot && (
                  <span
                    title={isConnected ? "EMQX Terhubung" : "Terputus"}
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: isConnected ? "#5E8C7B" : "#D9776A",
                      flexShrink: 0,
                    }}
                  />
                )}

                {/* Badge jumlah alert aktif pada menu Dashboard */}
                {item.href === "/dashboard" && alerts.length > 0 && (
                  <span
                    style={{
                      background: "#D9776A",
                      color: "#ffffff",
                      fontSize: "11px",
                      fontWeight: "bold",
                      padding: "1px 6px",
                      borderRadius: "10px",
                      flexShrink: 0,
                    }}
                  >
                    {alerts.length}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bagian Bawah: Status Broker & Tombol Keluar */}
      {!isMobile && (
        <div style={{ borderTop: "1px solid rgba(244, 242, 236, 0.1)", paddingTop: "14px" }}>
          <div
            style={{
              fontSize: "11px",
              color: "#94A3B8",
              padding: "0 10px 10px 10px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: isConnected ? "#5E8C7B" : "#D9776A",
              }}
            />
            <span>{isConnected ? "Broker EMQX Aktif" : "Broker Terputus"}</span>
          </div>

          <Link
            href="/login"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 12px",
              borderRadius: "8px",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: 500,
              color: "#D9776A",
            }}
          >
            <span>🚪</span>
            <span>Keluar</span>
          </Link>
        </div>
      )}
    </aside>
  );
}