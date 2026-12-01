import { useEffect, useState } from "react";
import mqtt from "mqtt";

const BROKER_URL = "wss://la1af05d.ala.asia-southeast1.emqxsl.com:8084/mqtt";
const MQTT_OPTIONS = {
  username: "mobcom",
  password: "mobcom123",
  clientId: `WebDashboard-${Math.random().toString(16).slice(2, 8)}`,
  clean: true,
  reconnectPeriod: 3000,
  keepalive: 30,
};

let sharedClient = null;
let globalCattleMap = {};
let globalAlerts = [];
let globalIsConnected = false;
const listeners = new Set();

// Pencatat jeda kirim Telegram (reset otomatis saat halaman di-refresh / server restart)
const lastTelegramSentMap = {};
const TELEGRAM_COOLDOWN_MS = 60 * 1000; // 60 detik

function triggerTelegramAlert(enrichedData) {
  const now = Date.now();
  const lastSent = lastTelegramSentMap[enrichedData.id] || 0;

  if (now - lastSent < TELEGRAM_COOLDOWN_MS) return;
  lastTelegramSentMap[enrichedData.id] = now;

  fetch("/api/telegram", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(enrichedData),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.error) console.error("Telegram API Error:", data.error);
      else console.log("[OK] Notifikasi Telegram terkirim ke Chat ID:", data.chatId);
    })
    .catch((err) => console.error("Gagal memanggil /api/telegram:", err));
}

function notifyListeners() {
  listeners.forEach((listener) =>
    listener({
      cattleList: Object.values(globalCattleMap),
      alerts: globalAlerts,
      isConnected: globalIsConnected,
    })
  );
}

function initMqttClient() {
  if (sharedClient || typeof window === "undefined") return;

  sharedClient = mqtt.connect(BROKER_URL, MQTT_OPTIONS);

  sharedClient.on("connect", () => {
    globalIsConnected = true;
    sharedClient.subscribe("smartcattle/telemetry/#");
    notifyListeners();
  });

  sharedClient.on("reconnect", () => {
    globalIsConnected = false;
    notifyListeners();
  });

  sharedClient.on("close", () => {
    globalIsConnected = false;
    notifyListeners();
  });

  sharedClient.on("error", () => {
    globalIsConnected = false;
    notifyListeners();
  });

  sharedClient.on("message", (_topic, message) => {
    try {
      const data = JSON.parse(message.toString());
      const timestamp = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      const enriched = { ...data, updatedAt: timestamp };
      globalCattleMap = {
        ...globalCattleMap,
        [data.id]: enriched,
      };

      if (data.status === "abnormal" || data.geofence === "outside") {
        const newAlert = {
          uid: `${data.id}-${Date.now()}`,
          id: data.id,
          time: timestamp,
          reason: data.reason || "Terdeteksi anomali fisiologis / geofence",
          temp: data.temp,
          bpm: data.bpm,
          geofence: data.geofence,
        };
        globalAlerts = [newAlert, ...globalAlerts].slice(0, 10);

        // Kirim otomatis ke Telegram saat paket abnormal masuk
        triggerTelegramAlert(enriched);
      }

      notifyListeners();
    } catch (err) {
      console.error("Gagal parsing payload MQTT:", err);
    }
  });
}

export function useCattleTelemetry() {
  const [state, setState] = useState({
    cattleList: Object.values(globalCattleMap),
    alerts: globalAlerts,
    isConnected: globalIsConnected,
  });

  useEffect(() => {
    initMqttClient();

    const handleUpdate = (newState) => setState(newState);
    listeners.add(handleUpdate);

    handleUpdate({
      cattleList: Object.values(globalCattleMap),
      alerts: globalAlerts,
      isConnected: globalIsConnected,
    });

    return () => {
      listeners.delete(handleUpdate);
    };
  }, []);

  return state;
}