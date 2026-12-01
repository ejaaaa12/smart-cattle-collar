import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { GiCow } from 'react-icons/gi';
import {
  LuArrowLeft,
  LuMail,
  LuLock,
  LuEye,
  LuEyeOff,
  LuShieldCheck,
  LuRadio,
  LuMapPin,
  LuActivity,
  LuTriangleAlert,
} from 'react-icons/lu';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Validasi akun demo Admin & Petugas (sinkron dengan Sidebar.js)
    if (email === 'admin@cattle.com' && password === 'admin123') {
      localStorage.setItem('role', 'admin');
      localStorage.setItem('email', email);
      router.push('/dashboard');
    } else if (email === 'petugas@cattle.com' && password === 'petugas123') {
      localStorage.setItem('role', 'petugas');
      localStorage.setItem('email', email);
      router.push('/dashboard');
    } else {
      setErrorMsg('Email atau password tidak sesuai. Gunakan akun demo di bawah.');
    }
  };

  const fillDemoAccount = (roleType) => {
    setErrorMsg('');
    if (roleType === 'admin') {
      setEmail('admin@cattle.com');
      setPassword('admin123');
    } else {
      setEmail('petugas@cattle.com');
      setPassword('petugas123');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
        backgroundColor: '#f8fafc',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* PANEL KIRI: BRANDING & VISUALISASI SISTEM */}
      <div
        style={{
          background: 'linear-gradient(145deg, #064e3b 0%, #0f172a 65%)',
          color: '#fff',
          padding: '48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Logo Atas */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: 'rgba(16, 185, 129, 0.2)',
              border: '1px solid #10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <GiCow size={26} color="#34d399" />
          </div>
          <div>
            <span style={{ fontWeight: 800, fontSize: '20px', letterSpacing: '-0.3px', display: 'block' }}>
              SmartCattle
            </span>
            <span style={{ fontSize: '12px', color: '#6ee7b7' }}>
              LoRa Livestock Telemetry
            </span>
          </div>
        </div>

        {/* Konten Tengah */}
        <div style={{ maxWidth: '440px', margin: '40px 0' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#6ee7b7',
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              padding: '5px 12px',
              borderRadius: '999px',
              marginBottom: '18px',
            }}
          >
            <LuRadio size={14} /> LPWAN 920–923 MHz Active
          </span>

          <h1 style={{ fontSize: '32px', fontWeight: 800, lineHeight: 1.25 }}>
            Kendali Penuh Kesehatan &amp; Lokasi Ternak dalam Satu Layar.
          </h1>

          <p style={{ color: '#cbd5e1', fontSize: '15px', lineHeight: 1.6, marginTop: '14px' }}>
            Pantau telemetri fisiologis (detak jantung &amp; suhu tubuh), posisi GPS real-time, serta atur batas poligon virtual fencing secara terpusat.
          </p>

          {/* Highlight Poin */}
          <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#e2e8f0' }}>
              <LuActivity color="#34d399" size={18} />
              <span>Deteksi anomali kesehatan ternak berbasis AI</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#e2e8f0' }}>
              <LuMapPin color="#34d399" size={18} />
              <span>Pemetaan spasial &amp; peringatan geofencing otomatis</span>
            </div>
          </div>
        </div>

        {/* Footer Kiri */}
        <div style={{ fontSize: '12px', color: '#94a3b8' }}>
          © 2026 SmartCattle Monitoring System • Capstone Project
        </div>
      </div>

      {/* PANEL KANAN: FORM LOGIN */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 24px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '420px',
            backgroundColor: '#fff',
            padding: '36px',
            borderRadius: '20px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
          }}
        >
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
              fontWeight: 600,
              color: '#059669',
              textDecoration: 'none',
            }}
          >
            <LuArrowLeft size={16} /> Kembali ke Beranda
          </Link>

          <div style={{ marginTop: '20px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a' }}>
              Selamat Datang
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
              Masuk untuk mengakses dashboard pemantauan ternak.
            </p>
          </div>

          {errorMsg && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#b91c1c',
                fontSize: '13px',
                padding: '10px 12px',
                borderRadius: '10px',
                marginBottom: '16px',
              }}
            >
              <LuTriangleAlert size={16} style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Input Email */}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Email Pengguna
              </label>
              <div style={{ position: 'relative' }}>
                <LuMail
                  size={18}
                  color="#94a3b8"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@cattle.com"
                  style={{
                    width: '100%',
                    padding: '11px 12px 11px 38px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '14px',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            {/* Input Password */}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <LuLock
                  size={18}
                  color="#94a3b8"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    padding: '11px 40px 11px 38px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '14px',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#64748b',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {showPassword ? <LuEyeOff size={18} /> : <LuEye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              style={{
                backgroundColor: '#059669',
                color: '#fff',
                padding: '12px',
                borderRadius: '10px',
                border: 'none',
                fontWeight: 600,
                fontSize: '15px',
                cursor: 'pointer',
                marginTop: '6px',
                boxShadow: '0 4px 12px rgba(5, 150, 105, 0.25)',
              }}
            >
              Masuk ke Sistem
            </button>
          </form>

          {/* AKUN DEMO QUICK-FILL */}
          <div
            style={{
              marginTop: '24px',
              paddingTop: '18px',
              borderTop: '1px solid #e2e8f0',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '10px' }}>
              <LuShieldCheck size={15} color="#059669" />
              <span>Akses Cepat Akun Demo (Klik untuk isi):</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                onClick={() => fillDemoAccount('admin')}
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#0f172a',
                  cursor: 'pointer',
                }}
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => fillDemoAccount('petugas')}
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#0f172a',
                  cursor: 'pointer',
                }}
              >
                Petugas
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}