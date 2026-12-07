import { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Sidebar from '../../components/Sidebar';
import { getAllLahan } from '../../utils/lahanStorage';
import { hitungLuasHektar } from '../../utils/geo';

const FieldMapOverview = dynamic(() => import('../../components/FieldMapOverview'), {
    ssr: false,
    loading: () => (
        <div
            style={{
                width: '100%',
                height: '460px',
                borderRadius: '10px',
                background: 'linear-gradient(90deg, #ece9e0 25%, #f7f5ef 50%, #ece9e0 75%)',
                backgroundSize: '200% 100%',
                animation: 'lahanShimmer 1.4s ease-in-out infinite',
            }}
        />
    ),
});

function PolygonMiniPreview({ koordinat = [], isSelected = false }) {
    const pointsAttr = useMemo(() => {
        if (!Array.isArray(koordinat) || koordinat.length < 3) return '';
        const lats = koordinat.map((p) => p[0]);
        const lngs = koordinat.map((p) => p[1]);
        const minLat = Math.min(...lats);
        const maxLat = Math.max(...lats);
        const minLng = Math.min(...lngs);
        const maxLng = Math.max(...lngs);

        const latSpan = maxLat - minLat || 0.0001;
        const lngSpan = maxLng - minLng || 0.0001;
        const pad = 8;
        const inner = 64 - pad * 2;

        return koordinat
            .map(([lat, lng]) => {
                const x = pad + ((lng - minLng) / lngSpan) * inner;
                const y = pad + (1 - (lat - minLat) / latSpan) * inner;
                return `${x.toFixed(1)},${y.toFixed(1)}`;
            })
            .join(' ');
    }, [koordinat]);

    const strokeColor = isSelected ? '#2F5D56' : '#5B87A6';
    const fillColor = isSelected ? 'rgba(94, 140, 123, 0.25)' : 'rgba(91, 135, 166, 0.16)';

    return (
        <div
            style={{
                width: '64px',
                height: '64px',
                minWidth: '64px',
                borderRadius: '12px',
                backgroundColor: isSelected ? 'rgba(94, 140, 123, 0.12)' : '#F4F2EC',
                border: `1px solid ${isSelected ? 'rgba(94, 140, 123, 0.4)' : '#e6e2d8'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {pointsAttr ? (
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                    <polygon
                        points={pointsAttr}
                        fill={fillColor}
                        stroke={strokeColor}
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                    {pointsAttr.split(' ').map((pair, idx) => {
                        const [cx, cy] = pair.split(',');
                        return <circle key={idx} cx={cx} cy={cy} r="2.2" fill={strokeColor} />;
                    })}
                </svg>
            ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5b6475" strokeWidth="2">
                    <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2" />
                </svg>
            )}
        </div>
    );
}

export default function LahanList() {
    const [lahanList, setLahanList] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [role, setRole] = useState(null);
    const [loading, setLoading] = useState(true);
    const [hoverBtnTambah, setHoverBtnTambah] = useState(false);

    useEffect(() => {
        const data = getAllLahan();
        setLahanList(data);
        if (data.length > 0) {
            setSelectedId(data[0].id);
        }
        setRole(localStorage.getItem('role'));
        setLoading(false);
    }, []);

    const lahanDenganLuas = useMemo(() => {
        return lahanList.map((item) => {
            let luas = null;
            try {
                const hasil = hitungLuasHektar(item.koordinat);
                if (typeof hasil === 'number' && !Number.isNaN(hasil)) {
                    luas = hasil;
                }
            } catch {
                luas = null;
            }
            return { ...item, luas };
        });
    }, [lahanList]);

    const totalLuasHektar = useMemo(() => {
        const valid = lahanDenganLuas.filter((l) => typeof l.luas === 'number');
        if (valid.length === 0) return null;
        return valid.reduce((acc, cur) => acc + cur.luas, 0);
    }, [lahanDenganLuas]);

    const selectedLahan = useMemo(() => {
        return lahanDenganLuas.find((l) => String(l.id) === String(selectedId)) || lahanDenganLuas[0] || null;
    }, [lahanDenganLuas, selectedId]);

    return (
        <div className="app-shell">
            <style>{`
                @keyframes lahanShimmer {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }
                .lahan-page-main {
                    margin-left: 0 !important;
                    flex: 1;
                    min-width: 0;
                    background-color: #F4F2EC;
                    min-height: 100vh;
                    padding: 24px 28px;
                    box-sizing: border-box;
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                    color: #1F2A37;
                }
                .lahan-stat-row {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                    gap: 16px;
                    margin-bottom: 20px;
                }
                .lahan-split-grid {
                    display: grid;
                    grid-template-columns: 4fr 6fr;
                    gap: 20px;
                    align-items: stretch;
                }
                .lahan-list-scroll {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    max-height: 500px;
                    overflow-y: auto;
                    padding-right: 4px;
                }
                @media (max-width: 900px) {
                    .lahan-page-main {
                        padding: 16px;
                    }
                    .lahan-split-grid {
                        grid-template-columns: 1fr;
                    }
                    .lahan-list-scroll {
                        max-height: none;
                    }
                }
            `}</style>

            <Sidebar />

            <main className="main-content lahan-page-main">
                {/* A. Header Banner */}
                <section
                    style={{
                        background: 'linear-gradient(125deg, #10172E 0%, #1d3540 52%, #2F5D56 100%)',
                        borderRadius: '14px',
                        padding: '24px 28px',
                        color: '#FFFFFF',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '16px',
                        marginBottom: '20px',
                        boxShadow: '0 4px 16px rgba(16, 23, 46, 0.12)',
                    }}
                >
                    <div>
                        <div
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                                padding: '4px 10px',
                                borderRadius: '999px',
                                fontSize: '12px',
                                fontWeight: 500,
                                marginBottom: '8px',
                                color: '#e6f0ed',
                            }}
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                                <line x1="9" y1="3" x2="9" y2="18" />
                                <line x1="15" y1="6" x2="15" y2="21" />
                            </svg>
                            <span>Manajemen Geospasial & Pagar Virtual</span>
                        </div>
                        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
                            Kelola Lahan
                        </h1>
                        <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: 'rgba(255, 255, 255, 0.82)' }}>
                            Atur area penggembalaan dan zona virtual fencing
                        </p>
                    </div>

                    {role === 'admin' && (
                        <Link href="/lahan/buat" style={{ textDecoration: 'none' }}>
                            <button
                                type="button"
                                onMouseEnter={() => setHoverBtnTambah(true)}
                                onMouseLeave={() => setHoverBtnTambah(false)}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    backgroundColor: hoverBtnTambah ? '#4f7a69' : '#5E8C7B',
                                    color: '#FFFFFF',
                                    border: 'none',
                                    borderRadius: '10px',
                                    padding: '11px 18px',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'background-color 0.18s ease',
                                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.18)',
                                }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                                    <line x1="12" y1="5" x2="12" y2="19" />
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                                <span>+ Tambah Lahan</span>
                            </button>
                        </Link>
                    )}
                </section>

                {/* E. Keadaan Memuat (Skeleton) */}
                {loading ? (
                    <div>
                        <div className="lahan-stat-row">
                            {[1, 2].map((n) => (
                                <div
                                    key={n}
                                    style={{
                                        height: '96px',
                                        borderRadius: '14px',
                                        background: 'linear-gradient(90deg, #ece9e0 25%, #f7f5ef 50%, #ece9e0 75%)',
                                        backgroundSize: '200% 100%',
                                        animation: 'lahanShimmer 1.4s ease-in-out infinite',
                                    }}
                                />
                            ))}
                        </div>
                        <div className="lahan-split-grid">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {[1, 2, 3].map((n) => (
                                    <div
                                        key={n}
                                        style={{
                                            height: '104px',
                                            borderRadius: '14px',
                                            background: 'linear-gradient(90deg, #ece9e0 25%, #f7f5ef 50%, #ece9e0 75%)',
                                            backgroundSize: '200% 100%',
                                            animation: 'lahanShimmer 1.4s ease-in-out infinite',
                                        }}
                                    />
                                ))}
                            </div>
                            <div
                                style={{
                                    height: '480px',
                                    borderRadius: '14px',
                                    background: 'linear-gradient(90deg, #ece9e0 25%, #f7f5ef 50%, #ece9e0 75%)',
                                    backgroundSize: '200% 100%',
                                    animation: 'lahanShimmer 1.4s ease-in-out infinite',
                                }}
                            />
                        </div>
                    </div>
                ) : lahanDenganLuas.length === 0 ? (
                    /* D. Keadaan Kosong */
                    <section
                        style={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #e6e2d8',
                            borderRadius: '14px',
                            padding: '56px 24px',
                            textAlign: 'center',
                            boxShadow: '0 2px 10px rgba(16, 23, 46, 0.04)',
                        }}
                    >
                        <div
                            style={{
                                width: '76px',
                                height: '76px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(94, 140, 123, 0.12)',
                                color: '#2F5D56',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '16px',
                            }}
                        >
                            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                                <circle cx="12" cy="11" r="2.5" />
                            </svg>
                        </div>
                        <h2 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: 700, color: '#1F2A37' }}>
                            Belum ada lahan terdaftar
                        </h2>
                        <p style={{ margin: '0 auto 22px auto', maxWidth: '420px', fontSize: '14px', color: '#5b6475', lineHeight: 1.6 }}>
                            Tambahkan titik batas poligon penggembalaan pertama agar perangkat kalung GPS NEO-6M dapat memantau zona virtual fencing.
                        </p>
                        {role === 'admin' && (
                            <Link href="/lahan/buat" style={{ textDecoration: 'none' }}>
                                <button
                                    type="button"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        backgroundColor: '#5E8C7B',
                                        color: '#FFFFFF',
                                        border: 'none',
                                        borderRadius: '10px',
                                        padding: '11px 20px',
                                        fontSize: '14px',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                    }}
                                >
                                    <span>+ Tambah Lahan</span>
                                </button>
                            </Link>
                        )}
                    </section>
                ) : (
                    <>
                        {/* B. Baris Kartu Ringkasan (hanya kartu yang angkanya valid dari data) */}
                        <section className="lahan-stat-row">
                            {/* Kartu 1: Total Lahan (Aksen Sage) */}
                            <div
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #e6e2d8',
                                    borderLeft: '4px solid #5E8C7B',
                                    borderRadius: '14px',
                                    padding: '18px 20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    boxShadow: '0 2px 10px rgba(16, 23, 46, 0.04)',
                                }}
                            >
                                <div>
                                    <div style={{ fontSize: '13px', fontWeight: 500, color: '#5b6475', marginBottom: '4px' }}>
                                        Total Lahan Terdaftar
                                    </div>
                                    <div style={{ fontSize: '26px', fontWeight: 700, color: '#1F2A37', lineHeight: 1.2 }}>
                                        {lahanDenganLuas.length}{' '}
                                        <span style={{ fontSize: '14px', fontWeight: 500, color: '#5b6475' }}>zona</span>
                                    </div>
                                </div>
                                <div
                                    style={{
                                        width: '44px',
                                        height: '44px',
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(94, 140, 123, 0.14)',
                                        color: '#2F5D56',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                                        <circle cx="12" cy="11" r="2.5" />
                                    </svg>
                                </div>
                            </div>

                            {/* Kartu 2: Total Luas Hektar (Aksen Biru Dusty) */}
                            {totalLuasHektar !== null && (
                                <div
                                    style={{
                                        backgroundColor: '#FFFFFF',
                                        border: '1px solid #e6e2d8',
                                        borderLeft: '4px solid #5B87A6',
                                        borderRadius: '14px',
                                        padding: '18px 20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        boxShadow: '0 2px 10px rgba(16, 23, 46, 0.04)',
                                    }}
                                >
                                    <div>
                                        <div style={{ fontSize: '13px', fontWeight: 500, color: '#5b6475', marginBottom: '4px' }}>
                                            Total Luas Area
                                        </div>
                                        <div style={{ fontSize: '26px', fontWeight: 700, color: '#1F2A37', lineHeight: 1.2 }}>
                                            {totalLuasHektar.toFixed(2)}{' '}
                                            <span style={{ fontSize: '14px', fontWeight: 500, color: '#5b6475' }}>hektar</span>
                                        </div>
                                    </div>
                                    <div
                                        style={{
                                            width: '44px',
                                            height: '44px',
                                            borderRadius: '12px',
                                            backgroundColor: 'rgba(91, 135, 166, 0.14)',
                                            color: '#5B87A6',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                                            <line x1="9" y1="3" x2="9" y2="18" />
                                            <line x1="15" y1="6" x2="15" y2="21" />
                                        </svg>
                                    </div>
                                </div>
                            )}
                        </section>

                        {/* C. Dua Kolom Utama (Kiri 40%, Kanan 60%) */}
                        <section className="lahan-split-grid">
                            {/* KOLOM KIRI: Daftar Kartu Lahan */}
                            <div
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #e6e2d8',
                                    borderRadius: '14px',
                                    padding: '18px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    boxShadow: '0 2px 10px rgba(16, 23, 46, 0.04)',
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        marginBottom: '14px',
                                        paddingBottom: '10px',
                                        borderBottom: '1px solid #e6e2d8',
                                    }}
                                >
                                    <span style={{ fontSize: '15px', fontWeight: 700, color: '#1F2A37' }}>
                                        Daftar Area Lahan
                                    </span>
                                    <span style={{ fontSize: '12px', color: '#5b6475' }}>
                                        Klik kartu untuk sorot di peta
                                    </span>
                                </div>

                                <div className="lahan-list-scroll">
                                    {lahanDenganLuas.map((l) => {
                                        const isSelected = String(l.id) === String(selectedLahan?.id);

                                        return (
                                            <div
                                                key={l.id}
                                                onClick={() => setSelectedId(l.id)}
                                                role="button"
                                                tabIndex={0}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === ' ') {
                                                        e.preventDefault();
                                                        setSelectedId(l.id);
                                                    }
                                                }}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    gap: '14px',
                                                    padding: '14px',
                                                    borderRadius: '14px',
                                                    border: isSelected ? '1.5px solid #5E8C7B' : '1px solid #e6e2d8',
                                                    backgroundColor: isSelected ? 'rgba(94, 140, 123, 0.08)' : '#FFFFFF',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.16s ease',
                                                }}
                                            >
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                                                    <PolygonMiniPreview koordinat={l.koordinat} isSelected={isSelected} />

                                                    <div style={{ minWidth: 0 }}>
                                                        <div
                                                            style={{
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: '8px',
                                                                flexWrap: 'wrap',
                                                                marginBottom: '4px',
                                                            }}
                                                        >
                                                            <span
                                                                style={{
                                                                    fontSize: '15px',
                                                                    fontWeight: 700,
                                                                    color: '#1F2A37',
                                                                    overflow: 'hidden',
                                                                    textOverflow: 'ellipsis',
                                                                    whiteSpace: 'nowrap',
                                                                }}
                                                            >
                                                                {l.nama}
                                                            </span>
                                                            <span
                                                                style={{
                                                                    padding: '2px 9px',
                                                                    borderRadius: '999px',
                                                                    fontSize: '11px',
                                                                    fontWeight: 600,
                                                                    backgroundColor: 'rgba(94, 140, 123, 0.16)',
                                                                    color: '#2F5D56',
                                                                }}
                                                            >
                                                                Pagar aktif
                                                            </span>
                                                        </div>

                                                        <div
                                                            style={{
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: '10px',
                                                                fontSize: '13px',
                                                                color: '#5b6475',
                                                                flexWrap: 'wrap',
                                                            }}
                                                        >
                                                            <span>{l.koordinat.length} titik batas</span>
                                                            {typeof l.luas === 'number' && (
                                                                <>
                                                                    <span>•</span>
                                                                    <span style={{ color: '#5B87A6', fontWeight: 600 }}>
                                                                        {l.luas.toFixed(2)} ha
                                                                    </span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <Link
                                                    href={`/lahan/${l.id}`}
                                                    onClick={(e) => e.stopPropagation()}
                                                    style={{ textDecoration: 'none', flexShrink: 0 }}
                                                >
                                                    <span
                                                        style={{
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            gap: '4px',
                                                            padding: '7px 12px',
                                                            borderRadius: '9px',
                                                            backgroundColor: '#FFFFFF',
                                                            border: '1px solid #e6e2d8',
                                                            color: '#2F5D56',
                                                            fontSize: '12px',
                                                            fontWeight: 600,
                                                        }}
                                                    >
                                                        <span>Edit</span>
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                            <polyline points="9 18 15 12 9 6" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* KOLOM KANAN: Peta Besar Zona Virtual Fencing */}
                            <div
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #e6e2d8',
                                    borderRadius: '14px',
                                    padding: '18px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    boxShadow: '0 2px 10px rgba(16, 23, 46, 0.04)',
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '10px',
                                        marginBottom: '12px',
                                        flexWrap: 'wrap',
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                padding: '4px 11px',
                                                borderRadius: '999px',
                                                backgroundColor: 'rgba(94, 140, 123, 0.14)',
                                                color: '#2F5D56',
                                                fontSize: '12px',
                                                fontWeight: 600,
                                            }}
                                        >
                                            <span
                                                style={{
                                                    width: '7px',
                                                    height: '7px',
                                                    borderRadius: '50%',
                                                    backgroundColor: '#5E8C7B',
                                                }}
                                            />
                                            Zona Virtual Fencing
                                        </span>
                                        {selectedLahan && (
                                            <span style={{ fontSize: '14px', fontWeight: 700, color: '#1F2A37' }}>
                                                — {selectedLahan.nama}
                                            </span>
                                        )}
                                    </div>

                                    {selectedLahan && (
                                        <span style={{ fontSize: '12px', color: '#5b6475' }}>
                                            {selectedLahan.koordinat.length} titik batas
                                            {typeof selectedLahan.luas === 'number'
                                                ? ` • ${selectedLahan.luas.toFixed(2)} ha`
                                                : ''}
                                        </span>
                                    )}
                                </div>

                                <div style={{ flex: 1, minHeight: '460px' }}>
                                    <FieldMapOverview
                                        lahanList={lahanDenganLuas}
                                        selectedLahanId={selectedLahan?.id}
                                        onSelectLahan={(id) => setSelectedId(id)}
                                        height="460px"
                                    />
                                </div>
                            </div>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}