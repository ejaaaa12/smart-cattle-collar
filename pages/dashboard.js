import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import { dummyCattle, initialLahan } from '../data/dummyData';
import { useRouter } from 'next/router';
import {
  LuTriangleAlert,
  LuMapPin,
  LuRadio,
  LuArrowUpRight,
  LuThermometer,
  LuShieldAlert,
  LuCircleCheck,
} from 'react-icons/lu';
import { GiCow } from 'react-icons/gi';
import { hitungLuasHektar } from '../utils/geo';

// Leaflet tidak support SSR, jadi wajib dynamic import tanpa ssr
const FieldMapOverview = dynamic(() => import('../components/FieldMapOverview'), {
  ssr: false,
  loading: () => (
    <div style={{ height: '380px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f5f9', borderRadius: '12px', color: '#64748b', fontSize: '14px' }}>
      Memuat peta spasial ternak...
    </div>
  ),
});

export default function Dashboard() {
  const router = useRouter();
  const [role, setRole] = useState('petugas');

  useEffect(() => {
    const savedRole = localStorage.getItem('role');
    if (savedRole) setRole(savedRole);
  }, []);

  const abnormal = dummyCattle.filter((c) => c.status === 'abnormal');
  const normalCount = dummyCattle.length - abnormal.length;
  const totalLuas = initialLahan.reduce((sum, l) => sum + hitungLuasHektar(l.koordinat), 0);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f1f5f9', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Sidebar />

      {/* Tambahkan marginLeft: '240px' agar tidak tertutup sidebar fixed */}
      <main style={{ flex: 1, marginLeft: '240px', minWidth: 0, padding: '28px 32px', overflowY: 'auto' }}>
        {/* TOP HEADER BANNER */}
        <div
          style={{
            background: 'linear-gradient(135deg, #064e3b 0%, #0f172a 100%)',
            borderRadius: '18px',
            padding: '24px 28px',
            color: '#ffffff',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '24px',
            boxShadow: '0 10px 25px -10px rgba(15, 23, 42, 0.25)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  border: '1px solid rgba(52, 211, 153, 0.4)',
                  color: '#6ee7b7',
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: '999px',
                  textTransform: 'uppercase',
                }}
              >
                <LuRadio size={13} /> Gateway LoRa Online
              </span>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                Mode Akses: <strong style={{ color: '#e2e8f0', textTransform: 'capitalize' }}>{role}</strong>
              </span>
            </div>

            <h1 style={{ fontSize: '26px', fontWeight: 800, margin: 0, letterSpacing: '-0.3px' }}>
              Dashboard Pemantauan Ternak
            </h1>
            <p style={{ fontSize: '14px', color: '#cbd5e1', margin: '4px 0 0' }}>
              Ringkasan kondisi fisiologis dan sebaran spasial ternak secara real-time.
            </p>
          </div>

          <Link
            href="/sapi"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#10b981',
              color: '#ffffff',
              padding: '10px 18px',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 700,
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
            }}
          >
            Lihat Semua Sapi <LuArrowUpRight size={16} />
          </Link>
        </div>

        {/* 3 KARTU STATISTIK */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            marginBottom: '24px',
          }}
        >
          {/* KARTU 1: TOTAL SAPI */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '20px 24px',
              border: '1px solid #e2e8f0',
              borderLeft: '5px solid #2563eb',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>Total Ternak Terdaftar</span>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>
                {dummyCattle.length} <span style={{ fontSize: '14px', fontWeight: 500, color: '#64748b' }}>Ekor</span>
              </div>
              <span style={{ fontSize: '12px', color: '#059669', fontWeight: 600 }}>
                {normalCount} ekor dalam kondisi normal
              </span>
            </div>

            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '14px',
                backgroundColor: '#eff6ff',
                color: '#2563eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <GiCow size={28} />
            </div>
          </div>

          {/* KARTU 2: KONDISI ABNORMAL */}
          <div
            style={{
              backgroundColor: abnormal.length > 0 ? '#fef2f2' : '#ffffff',
              borderRadius: '16px',
              padding: '20px 24px',
              border: abnormal.length > 0 ? '1px solid #fecaca' : '1px solid #e2e8f0',
              borderLeft: abnormal.length > 0 ? '5px solid #dc2626' : '5px solid #10b981',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: abnormal.length > 0 ? '#991b1b' : '#64748b' }}>
                Kondisi Abnormal
              </span>
              <div style={{ fontSize: '32px', fontWeight: 800, color: abnormal.length > 0 ? '#dc2626' : '#0f172a', marginTop: '4px' }}>
                {abnormal.length} <span style={{ fontSize: '14px', fontWeight: 500 }}>Ekor</span>
              </div>
              <span style={{ fontSize: '12px', color: abnormal.length > 0 ? '#b91c1c' : '#059669', fontWeight: 600 }}>
                {abnormal.length > 0 ? 'Memerlukan pengecekan segera' : 'Semua ternak terpantau aman'}
              </span>
            </div>

            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '14px',
                backgroundColor: abnormal.length > 0 ? '#fee2e2' : '#d1fae5',
                color: abnormal.length > 0 ? '#dc2626' : '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {abnormal.length > 0 ? <LuTriangleAlert size={26} /> : <LuCircleCheck size={26} />}
            </div>
          </div>

          {/* KARTU 3: TOTAL LUAS LAHAN */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '20px 24px',
              border: '1px solid #e2e8f0',
              borderLeft: '5px solid #059669',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>Total Luas Lahan</span>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>
                {totalLuas.toFixed(2)} <span style={{ fontSize: '15px', fontWeight: 600, color: '#059669' }}>ha</span>
              </div>
              <span style={{ fontSize: '12px', color: '#64748b' }}>
                {initialLahan.length} zona virtual fencing aktif
              </span>
            </div>

            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '14px',
                backgroundColor: '#ecfdf5',
                color: '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LuMapPin size={26} />
            </div>
          </div>
        </div>

        {/* GRID BAWAH: PETA LOKASI & PANEL PERLU PERHATIAN */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.7fr) minmax(300px, 1fr)',
            gap: '20px',
            alignItems: 'start',
          }}
        >
          {/* PANEL KIRI: PETA LOKASI SAPI */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '18px',
              padding: '22px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                  Peta Lokasi &amp; Zona Virtual Fencing
                </h2>
                <p style={{ fontSize: '12px', color: '#64748b', margin: '2px 0 0' }}>
                  Sebaran koordinat GPS node kalung terhadap poligon area penggembalaan
                </p>
              </div>

              <Link
                href="/lahan"
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#059669',
                  backgroundColor: '#ecfdf5',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  border: '1px solid #a7f3d0',
                }}
              >
                Kelola Lahan →
              </Link>
            </div>

            <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
              <FieldMapOverview />
            </div>
          </div>

          {/* PANEL KANAN: PERLU PERHATIAN */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '18px',
              padding: '22px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                Perlu Perhatian
              </h2>
              {abnormal.length > 0 && (
                <span
                  style={{
                    backgroundColor: '#fee2e2',
                    color: '#dc2626',
                    fontSize: '12px',
                    fontWeight: 700,
                    padding: '2px 10px',
                    borderRadius: '999px',
                  }}
                >
                  {abnormal.length} Peringatan
                </span>
              )}
            </div>

            {abnormal.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px 16px', backgroundColor: '#f8fafc', borderRadius: '12px', color: '#64748b', fontSize: '13px' }}>
                Tidak ada peringatan anomali saat ini.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {abnormal.map((cattle) => {
                  const suhuVal = cattle.suhu ?? cattle.temperature;
                  const isFever = suhuVal >= 39.5;
                  return (
                    <div
                      key={cattle.id}
                      onClick={() => router.push('/sapi')}
                      style={{
                        cursor: 'pointer',
                        padding: '14px',
                        borderRadius: '12px',
                        backgroundColor: isFever ? '#fef2f2' : '#fffbeb',
                        border: isFever ? '1px solid #fecaca' : '1px solid #fde68a',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span
                            style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '8px',
                              backgroundColor: isFever ? '#fee2e2' : '#fef3c7',
                              color: isFever ? '#dc2626' : '#d97706',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {isFever ? <LuThermometer size={16} /> : <LuShieldAlert size={16} />}
                          </span>
                          <strong style={{ fontSize: '14px', color: '#0f172a' }}>
                            {cattle.nama || cattle.name || `Sapi #${cattle.id}`}
                          </strong>
                        </div>

                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            backgroundColor: isFever ? '#dc2626' : '#d97706',
                            color: '#ffffff',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {suhuVal ? `${suhuVal}°C • ` : ''}{cattle.aktivitas || cattle.activity || 'Abnormal'}
                        </span>
                      </div>

                      <p style={{ fontSize: '12.5px', color: '#475569', lineHeight: 1.5, margin: 0 }}>
                        {cattle.catatan || cattle.keterangan || cattle.alert || 'Terdeteksi parameter di luar batas normal.'}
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