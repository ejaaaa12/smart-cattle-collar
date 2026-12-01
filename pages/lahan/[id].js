import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Sidebar from '../../components/Sidebar';
import { dummyCattle } from '../../data/dummyData';
import { getAllLahan } from '../../utils/lahanStorage';
import { hitungLuasHektar } from '../../utils/geo';
import { LuArrowLeft, LuMapPin } from 'react-icons/lu';

// Leaflet tidak support SSR, jadi wajib dynamic import tanpa ssr
const FieldMapOverview = dynamic(() => import('../../components/FieldMapOverview'), {
    ssr: false,
    loading: () => <p style={{ color: '#9ca3af', fontSize: 14 }}>Memuat peta...</p>,
});

export default function LahanDetail() {
    const router = useRouter();
    const { id } = router.query;
    const [lahan, setLahan] = useState(null);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        if (!id) return; // router.query masih kosong di render pertama

        const allLahan = getAllLahan();
        const found = allLahan.find((l) => String(l.id) === String(id));

        if (found) {
            setLahan(found);
        } else {
            setNotFound(true);
        }
    }, [id]);

    if (notFound) {
        return (
            <div className="app-shell">
                <Sidebar />
                <div className="main-content">
                    <p>Lahan tidak ditemukan.</p>
                    <Link href="/lahan">
                        <button className="btn secondary"><LuArrowLeft /> Kembali ke daftar lahan</button>
                    </Link>
                </div>
            </div>
        );
    }

    if (!lahan) return null; // masih loading

    const sapiDiLahan = dummyCattle.filter((c) => c.lahanId === lahan.id);
    const luas = hitungLuasHektar(lahan.koordinat);

    return (
        <div className="app-shell">
            <Sidebar />
            <div className="main-content">
                <Link href="/lahan">
                    <button className="btn secondary" style={{ marginBottom: 20 }}>
                        <LuArrowLeft /> Kembali
                    </button>
                </Link>

                <h2>{lahan.nama}</h2>
                <p className="page-subtitle">Detail area dan sapi yang berada di lahan ini</p>

                <div className="stat-grid">
                    <div className="stat-card">
                        <div>
                            <div className="label">Luas area</div>
                            <div className="value">{luas.toFixed(2)} ha</div>
                        </div>
                        <div className="icon-badge green"><LuMapPin /></div>
                    </div>
                    <div className="stat-card">
                        <div>
                            <div className="label">Titik batas</div>
                            <div className="value">{lahan.koordinat.length}</div>
                        </div>
                        <div className="icon-badge blue"><LuMapPin /></div>
                    </div>
                    <div className="stat-card">
                        <div>
                            <div className="label">Sapi di lahan ini</div>
                            <div className="value">{sapiDiLahan.length}</div>
                        </div>
                        <div className="icon-badge red"><LuMapPin /></div>
                    </div>
                </div>

                <div className="map-panel" style={{ marginTop: 16 }}>
                    <h3 style={{ marginTop: 0 }}>Peta area lahan</h3>
                    <FieldMapOverview cattle={sapiDiLahan} lahanList={[lahan]} height="420px" />
                </div>
            </div>
        </div>
    );
}