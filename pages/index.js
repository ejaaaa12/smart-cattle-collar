import Link from 'next/link';
import { GiCow } from 'react-icons/gi';
import {
  LuArrowRight,
  LuCpu,
  LuRadio,
  LuServer,
  LuLayoutDashboard,
  LuMapPin,
  LuBrainCircuit,
} from 'react-icons/lu';

export default function LandingPage() {
  const hardwareList = [
    {
      name: 'ESP32 Microcontroller',
      desc: 'Unit pemroses utama berdaya rendah untuk mengakuisisi seluruh data sensor dan mengendalikan aktuator vibrasi.',
      img: '/sensor/esp32.png',
    },
    {
      name: 'LoRa Transceiver (920–923 MHz)',
      desc: 'Modul komunikasi nirkabel jarak jauh (LPWAN) untuk mengirim paket telemetri ke gateway tanpa butuh sinyal seluler.',
      img: '/sensor/LoRa.jpg',
    },
    {
      name: 'MLX90614',
      desc: 'Sensor suhu inframerah menghadap kulit sapi untuk memantau demam atau stres panas secara non-kontak.',
      img: '/sensor/mlx90614.png',
    },
    {
      name: 'MAX30102',
      desc: 'Sensor optik pemantau denyut jantung (BPM) yang menempel langsung pada permukaan kulit leher.',
      img: '/sensor/max30102_1.png',
    },
    {
      name: 'MPU-6050 IMU',
      desc: 'Sensor akselerometer & giroskop 6-axis untuk membaca pergerakan kepala dan pola aktivitas ternak.',
      img: '/sensor/mpu-6050.png',
    },
    {
      name: 'GPS NEO-6M + Motor Vibrasi',
      desc: 'Pelacakan koordinat spasial real-time sekaligus umpan balik getar di leher untuk peringatan batas virtual.',
      img: '/sensor/gps.png',
    },
    {
      name: 'Baterai INR18650 (Li-Ion 3.7V)',
      desc: 'Catu daya berkapasitas tinggi di kompartemen bawah yang sekaligus berfungsi sebagai pemberat penyeimbang kalung.',
      img: '/sensor/Battrey.jpg',
    },
  ];

  const architectureSteps = [
    {
      step: '01 • Edge Node',
      title: 'Smart Cattle Collar',
      desc: 'ESP32 membaca sensor suhu (MLX90614), detak jantung (MAX30102), IMU (MPU-6050), dan GPS (NEO-6M), lalu mengirim paket via LoRa.',
      icon: <LuCpu size={24} color="#5E8C7B" />,
      badgeBg: 'rgba(94, 140, 123, 0.16)',
      stepColor: '#2F5D56',
    },
    {
      step: '02 • Transmisi LPWAN',
      title: 'LoRa Gateway',
      desc: 'Gateway berbasis Raspberry Pi menerima paket data frekuensi 920–923 MHz dari jangkauan hingga beberapa kilometer di area peternakan.',
      icon: <LuRadio size={24} color="#5B87A6" />,
      badgeBg: 'rgba(91, 135, 166, 0.16)',
      stepColor: '#5B87A6',
    },
    {
      step: '03 • Cloud & AI',
      title: 'MQTT Broker & Backend',
      desc: 'Data diteruskan ke broker MQTT, diproses oleh backend & model klasifikasi AI untuk deteksi anomali kesehatan dan batas geofencing.',
      icon: <LuServer size={24} color="#9A8FBF" />,
      badgeBg: 'rgba(154, 143, 191, 0.18)',
      stepColor: '#6d6296',
    },
    {
      step: '04 • Aplikasi',
      title: 'Web Monitoring',
      desc: 'Peternak dan petugas memantau peta spasial Leaflet, grafik biometrik, serta menerima notifikasi dini jika ternak keluar zona.',
      icon: <LuLayoutDashboard size={24} color="#a37a2d" />,
      badgeBg: 'rgba(227, 183, 102, 0.24)',
      stepColor: '#9c7224',
    },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F4F2EC', color: '#10172E', fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
      {/* NAVBAR */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 32px',
          backgroundColor: 'rgba(244, 242, 236, 0.92)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid #e2ded3',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 800, fontSize: '19px', color: '#2F5D56' }}>
          <GiCow size={28} color="#5E8C7B" />
          <span>Smart Cattle Collar</span>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '14px', fontWeight: 500, color: '#475569' }}>
          <a href="#arsitektur" style={{ textDecoration: 'none', color: 'inherit' }}>Arsitektur Sistem</a>
          <a href="#perangkat" style={{ textDecoration: 'none', color: 'inherit' }}>Kalung &amp; AI</a>
          <Link
            href="/login"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#2F5D56',
              color: '#ffffff',
              padding: '9px 18px',
              borderRadius: '9px',
              textDecoration: 'none',
              fontWeight: 600,
              boxShadow: '0 4px 12px rgba(47, 93, 86, 0.2)',
            }}
          >
            Login <LuArrowRight />
          </Link>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section style={{ maxWidth: '1140px', margin: '0 auto', padding: '52px 24px 68px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '44px', alignItems: 'center' }}>
        <div>
          <span
            style={{
              display: 'inline-block',
              backgroundColor: 'rgba(94, 140, 123, 0.16)',
              border: '1px solid rgba(94, 140, 123, 0.35)',
              color: '#2F5D56',
              fontSize: '12px',
              fontWeight: 700,
              padding: '6px 14px',
              borderRadius: '999px',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
            }}
          >
            LoRa IoT &amp; Smart Livestock System
          </span>

          <h1 style={{ fontSize: '40px', fontWeight: 800, lineHeight: 1.15, marginTop: '18px', color: '#10172E', letterSpacing: '-0.4px' }}>
            Pemantauan Fisiologis &amp; Pelacakan Spasial Ternak Real-Time
          </h1>

          <p style={{ color: '#4a5568', fontSize: '16.5px', lineHeight: 1.6, marginTop: '16px' }}>
            Sistem prototipe kalung pintar berbasis komunikasi jarak jauh <strong style={{ color: '#2F5D56' }}>LoRa (920–923 MHz)</strong> untuk memantau detak jantung, suhu tubuh, koordinat GPS, serta penerapan <em>context-aware virtual fencing</em> pada sapi.
          </p>

          <div style={{ marginTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link
              href="/login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#2F5D56',
                color: '#ffffff',
                padding: '13px 24px',
                borderRadius: '10px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '15px',
                boxShadow: '0 6px 16px rgba(47, 93, 86, 0.25)',
              }}
            >
              Masuk ke Dashboard <LuArrowRight />
            </Link>

            <a
              href="#arsitektur"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#ffffff',
                color: '#10172E',
                padding: '13px 22px',
                borderRadius: '10px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '15px',
                border: '1px solid #dcd7cb',
              }}
            >
              Lihat Arsitektur
            </a>
          </div>
        </div>

        {/* MEDIA CARD: LIVE TELEMETRY SAPI */}
        <div
          style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            background: 'linear-gradient(145deg, #10172E 0%, #1d3540 60%, #2F5D56 100%)',
            border: '1px solid rgba(94, 140, 123, 0.35)',
            boxShadow: '0 20px 35px -10px rgba(16, 23, 46, 0.25)',
            minHeight: '360px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '24px',
            color: '#F4F2EC',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: 'rgba(94, 140, 123, 0.22)',
                border: '1px solid rgba(138, 181, 165, 0.45)',
                color: '#a7d3c3',
                fontSize: '11.5px',
                fontWeight: 600,
                padding: '4px 12px',
                borderRadius: '999px',
              }}
            >
              ● LIVE TELEMETRY NODE #01
            </span>
            <span style={{ fontSize: '12px', color: '#cbd5e1' }}>LoRa 923 MHz • RSSI -78 dBm</span>
          </div>

          <div style={{ textAlign: 'center', margin: '24px 0' }}>
            <div
              style={{
                width: '92px',
                height: '92px',
                margin: '0 auto',
                borderRadius: '50%',
                backgroundColor: 'rgba(94, 140, 123, 0.18)',
                border: '2px solid #5E8C7B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <GiCow size={50} color="#8AB5A5" />
            </div>
            <p style={{ marginTop: '12px', fontWeight: 700, fontSize: '16px', color: '#ffffff' }}>Sapi Limousin — ID: COW-001</p>
            <p style={{ fontSize: '13px', color: '#cbd5e1' }}>
              Status AI: <strong style={{ color: '#E3B766' }}>Normal (Merumput Aktif)</strong>
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '10px',
              backgroundColor: 'rgba(16, 23, 46, 0.72)',
              padding: '14px',
              borderRadius: '12px',
              border: '1px solid rgba(244, 242, 236, 0.12)',
            }}
          >
            <div>
              <span style={{ fontSize: '11px', color: '#94A3B8', display: 'block' }}>Detak Jantung</span>
              <strong style={{ fontSize: '15px', color: '#F4F2EC' }}>68 BPM</strong>
            </div>
            <div>
              <span style={{ fontSize: '11px', color: '#94A3B8', display: 'block' }}>Suhu Tubuh</span>
              <strong style={{ fontSize: '15px', color: '#F4F2EC' }}>38.5 °C</strong>
            </div>
            <div>
              <span style={{ fontSize: '11px', color: '#94A3B8', display: 'block' }}>Virtual Fence</span>
              <strong style={{ fontSize: '15px', color: '#8AB5A5' }}>Aman (Zona A)</strong>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION ARSITEKTUR SISTEM */}
      <section id="arsitektur" style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e6e2d8', borderBottom: '1px solid #e6e2d8', padding: '68px 24px' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 44px' }}>
            <h2 style={{ fontSize: '29px', fontWeight: 800, color: '#10172E' }}>Arsitektur Sistem End-to-End</h2>
            <p style={{ color: '#5b6475', marginTop: '10px', fontSize: '15px' }}>
              Alur akuisisi data sensor dari leher ternak menuju server pemrosesan hingga visualisasi web secara real-time tanpa bergantung pada jaringan seluler di area padang rumput.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '18px' }}>
            {architectureSteps.map((item) => (
              <div
                key={item.step}
                style={{
                  backgroundColor: '#F4F2EC',
                  border: '1px solid #e6e2d8',
                  borderRadius: '16px',
                  padding: '22px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      backgroundColor: item.badgeBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {item.icon}
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: item.stepColor }}>{item.step}</span>
                </div>
                <h3 style={{ fontSize: '17.5px', fontWeight: 700, marginBottom: '8px', color: '#10172E' }}>{item.title}</h3>
                <p style={{ fontSize: '13.5px', color: '#4a5568', lineHeight: 1.55, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION KALUNG PINTAR & MODEL AI */}
      <section id="perangkat" style={{ maxWidth: '1140px', margin: '0 auto', padding: '68px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px', alignItems: 'start' }}>
          {/* KARTU HARDWARE KALUNG + GAMBAR KOMPONEN LENGKAP */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e6e2d8', borderRadius: '20px', padding: '28px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#5B87A6', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
              Hardware Wearable
            </span>
            <h3 style={{ fontSize: '23px', fontWeight: 800, marginTop: '6px', color: '#10172E' }}>Desain Kalung Multi-Sensor</h3>

            <div style={{ marginTop: '16px', borderRadius: '12px', border: '1px solid #e6e2d8', padding: '12px', backgroundColor: '#ffffff' }}>
              <img
                src="/kalung.jpg"
                alt="Anatomi Komponen Smart Cattle Collar"
                style={{ width: '100%', maxHeight: '280px', objectFit: 'contain', display: 'block' }}
              />
            </div>

            <p style={{ color: '#4a5568', fontSize: '14px', marginTop: '16px', lineHeight: 1.6 }}>
              Dirancang dengan kompartemen terpisah: modul atas untuk mikrokontroler, transceiver LoRa, GPS, dan IMU; bagian dalam untuk sensor kontak kulit &amp; motor vibrasi; serta kompartemen baterai di sisi bawah sebagai penyeimbang.
            </p>

            <div style={{ marginTop: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {hardwareList.map((sensor) => (
                <div
                  key={sensor.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '10px 12px',
                    backgroundColor: '#F4F2EC',
                    borderRadius: '12px',
                    border: '1px solid #e6e2d8',
                  }}
                >
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '10px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #dcd7cb',
                      padding: '4px',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={sensor.img}
                      alt={sensor.name}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </div>

                  <span style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#4a5568' }}>
                    <strong style={{ color: '#10172E' }}>{sensor.name}:</strong> {sensor.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* KARTU MODEL AI & VIRTUAL FENCING */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e6e2d8', borderRadius: '20px', padding: '28px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#6d6296', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
              Kecerdasan Buatan
            </span>
            <h3 style={{ fontSize: '23px', fontWeight: 800, marginTop: '6px', color: '#10172E' }}>Model Klasifikasi Kondisi &amp; Geofencing</h3>
            <p style={{ color: '#4a5568', fontSize: '14px', marginTop: '10px', lineHeight: 1.6 }}>
              Kombinasi data fisiologis dan pergerakan dianalisis untuk membedakan perilaku normal (berjalan, merumput, istirahat) dengan indikasi gangguan kesehatan.
            </p>

            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ backgroundColor: '#F4F2EC', padding: '16px', borderRadius: '12px', border: '1px solid #e6e2d8', borderLeft: '4px solid #9A8FBF' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '14px', color: '#10172E' }}>
                  <LuBrainCircuit color="#6d6296" size={18} />
                  <span>Deteksi Anomali Fisiologis</span>
                </div>
                <p style={{ fontSize: '13px', color: '#4a5568', marginTop: '6px', lineHeight: 1.55, marginBottom: 0 }}>
                  Menandai status sapi secara otomatis menjadi <strong style={{ color: '#a6463a' }}>Abnormal</strong> apabila suhu tubuh, detak jantung, atau inaktivitas melewati ambang batas normal.
                </p>
              </div>

              <div style={{ backgroundColor: '#F4F2EC', padding: '16px', borderRadius: '12px', border: '1px solid #e6e2d8', borderLeft: '4px solid #5E8C7B' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '14px', color: '#10172E' }}>
                  <LuMapPin color="#2F5D56" size={18} />
                  <span>Context-Aware Virtual Fencing</span>
                </div>
                <p style={{ fontSize: '13px', color: '#4a5568', marginTop: '6px', lineHeight: 1.55, marginBottom: 0 }}>
                  Mengaktifkan peringatan getaran bertahap saat sapi mendekati batas poligon lahan yang digambar pada peta dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid #e6e2d8', backgroundColor: '#10172E', padding: '24px', textAlign: 'center', fontSize: '13px', color: '#94A3B8' }}>
        © 2026 Smart Cattle Collar — Sistem Prototipe Berbasis LoRa untuk Pemantauan Fisiologis &amp; Pelacakan Spasial Ternak.
      </footer>
    </div>
  );
}