import { useState } from 'react';
import dynamic from 'next/dynamic';
import Sidebar from '../../components/Sidebar';
import { useRouter } from 'next/router';
import { saveLahan } from '../../utils/lahanStorage';

const FieldMap = dynamic(() => import('../../components/FieldMap'), { ssr: false });

export default function BuatLahan() {
    const [nama, setNama] = useState('Lahan Baru');
    const router = useRouter();

    function handleSave(points) {
        if (!nama.trim()) {
            alert('Nama lahan tidak boleh kosong');
            return;
        }

        saveLahan({ nama: nama.trim(), koordinat: points });
        alert(`Lahan "${nama}" berhasil disimpan dengan ${points.length} titik!`);
        router.push('/lahan');
    }

    return (
        <div className="app-shell">
            <Sidebar />
            <div className="main-content">
                <h2>Gambar Batas Lahan</h2>
                <p className="page-subtitle">Klik di peta untuk menambahkan titik batas (minimal 3 titik)</p>

                <div className="card">
                    <input
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        style={{
                            padding: '11px 14px', marginBottom: 16, width: '100%', maxWidth: 320,
                            border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 14,
                        }}
                        placeholder="Nama lahan"
                    />
                    <FieldMap editable={true} onSave={handleSave} />
                </div>
            </div>
        </div>
    );
}