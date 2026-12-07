let cachedChatId = process.env.TELEGRAM_CHAT_ID || null;

async function resolveChatId(token) {
  if (cachedChatId) return cachedChatId;

  const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
  const data = await res.json();

  if (data.ok && Array.isArray(data.result) && data.result.length > 0) {
    const lastUpdate = data.result[data.result.length - 1];
    const chatId =
      lastUpdate.message?.chat?.id ||
      lastUpdate.my_chat_member?.chat?.id ||
      lastUpdate.callback_query?.message?.chat?.id;

    if (chatId) {
      cachedChatId = String(chatId);
      return cachedChatId;
    }
  }
  return null;
}

export default async function handler(req, res) {
  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    return res.status(500).json({
      error: "TELEGRAM_BOT_TOKEN belum dikonfigurasi pada environment variables.",
    });
  }

  const chatId = await resolveChatId(token);

  if (!chatId) {
    return res.status(400).json({
      error:
        "Chat ID belum ditemukan. Buka t.me/sapipintar_bot di Telegram lalu klik START atau kirim pesan terlebih dahulu.",
    });
  }

  // Dukungan GET /api/telegram untuk tes koneksi instan
  const isTest = req.method === "GET";
  const bodyData = isTest
    ? {
        id: "COW-001 (TEST)",
        temp: 40.2,
        bpm: 108,
        act: "Berjalan / Aktif",
        geofence: "outside",
        reason: "Uji Koneksi Sistem SmartCattle ke Telegram",
        lat: -6.9053,
        lng: 107.623001,
        updatedAt: new Date().toLocaleTimeString("id-ID"),
      }
    : req.body;

  if (req.method !== "POST" && !isTest) {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { id, temp, bpm, act, geofence, reason, lat, lng, updatedAt } = bodyData;
  const isOut = geofence === "outside";
  const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;

  const text = [
    `🚨 *PERINGATAN SMART CATTLE COLLAR*`,
    ``,
    `🐄 *ID Ternak:* ${id}`,
    `⏰ *Waktu:* ${updatedAt || "-"} WIB`,
    `⚠️ *Keterangan:* ${reason || "Terdeteksi anomali"}`,
    ``,
    `📊 *Data Fisiologis & Lokasi:*`,
    `• Suhu Tubuh: *${temp} °C*`,
    `• Detak Jantung: *${bpm} BPM*`,
    `• Aktivitas: ${act}`,
    `• Status Zona: *${isOut ? "KELUAR BATAS LAHAN!" : "Dalam Zona"}*`,
    ``,
    `📍 [Lihat Lokasi Sapi di Google Maps](${mapsUrl})`,
  ].join("\n");

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
        disable_web_page_preview: true,
      }),
    });

    const result = await tgRes.json();
    if (!result.ok) {
      return res.status(500).json({ error: result.description });
    }

    return res.status(200).json({ success: true, chatId });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}