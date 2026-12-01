import Link from "next/link";
import { useRouter } from "next/router";
import { useCattleTelemetry } from "../utils/useCattleTelemetry";

export default function Sidebar() {
  const router = useRouter();
  const { isConnected, alerts } = useCattleTelemetry();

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
        width: "240px",
        background: "#0f172a",
        color: "#f8fafc",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "20px 14px",
        minHeight: "100vh",
        flexShrink: 0,
      }}
    >
      <div>
        {/* Logo & Judul Aplikasi */}
        <div
          style={{
            padding: "8px 12px 20px 12px",
            borderBottom: "1px solid #1e293b",
            marginBottom: "18px",
          }}
        >
          <div style={{ fontSize: "17px", fontWeight: "bold", color: "#22c55e" }}>
            SmartCattle IoT
          </div>
          <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>
            Panel Petugas Lapangan
          </div>
        </div>

        {/* Daftar Menu Navigasi */}
        <nav style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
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
                  padding: "10px 12px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: active ? "600" : "400",
                  background: active ? "#1e293b" : "transparent",
                  color: active ? "#ffffff" : "#cbd5e1",
                  borderLeft: active ? "3px solid #22c55e" : "3px solid transparent",
                  transition: "all 0.15s ease",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
                      background: isConnected ? "#22c55e" : "#ef4444",
                    }}
                  />
                )}

                {/* Badge jumlah alert aktif pada menu Dashboard */}
                {item.href === "/dashboard" && alerts.length > 0 && (
                  <span
                    style={{
                      background: "#ef4444",
                      color: "#ffffff",
                      fontSize: "11px",
                      fontWeight: "bold",
                      padding: "1px 6px",
                      borderRadius: "10px",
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
      <div style={{ borderTop: "1px solid #1e293b", paddingTop: "14px" }}>
        <div
          style={{
            fontSize: "11px",
            color: "#94a3b8",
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
              background: isConnected ? "#22c55e" : "#ef4444",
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
            color: "#f87171",
          }}
        >
          <span>🚪</span>
          <span>Keluar</span>
        </Link>
      </div>
    </aside>
  );
}