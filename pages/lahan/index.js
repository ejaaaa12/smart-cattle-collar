import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Link from 'next/link';
import { LuMapPin, LuPlus, LuChevronRight } from 'react-icons/lu';
import { getAllLahan } from '../../utils/lahanStorage';

export default function LahanList() {
    const [lahanList, setLahanList] = useState([]);
    const [role, setRole] = useState(null);

    useEffect(() => {
        setLahanList(getAllLahan());
        setRole(localStorage.getItem('role'));
    }, []);

    return (
        <div className="app-shell">
            <Sidebar />
            <div className="main-content">
                <div className="map-toolbar">
                    <div>
                        <h2>Kelola Lahan</h2>
                        <p className="page-subtitle" style={{ marginBottom: 0 }}>{lahanList.length} lahan terdaftar</p>
                    </div>
                    {role === 'admin' && (
                        <Link href="/lahan/buat">
                            <button className="btn"><LuPlus /> Tambah Lahan Baru</button>
                        </Link>
                    )}
                </div>

                {lahanList.map((l) => (
                    <Link key={l.id} href={`/lahan/${l.id}`}>
                        <div className="list-item">
                            <div className="list-item-left">
                                <div className="avatar-circle normal">
                                    <LuMapPin color="#16a34a" />
                                </div>
                                <div>
                                    <div className="cattle-name">{l.nama}</div>
                                    <div className="cattle-meta">{l.koordinat.length} titik batas</div>
                                </div>
                            </div>
                            <LuChevronRight color="#9ca3af" />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}