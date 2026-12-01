import { useRouter } from 'next/router';
import Sidebar from '../../components/Sidebar';
import { dummyCattle } from '../../data/dummyData';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { LuTriangleAlert, LuThermometer, LuActivity, LuArrowLeft } from 'react-icons/lu';

export default function SapiDetail() {
    const router = useRouter();
    const { id } = router.query;
    const cattle = dummyCattle.find((c) => c.id === id);

    if (!cattle) {
        return (
            <div className="app-shell">
                <Sidebar />
                <div className="main-content">Memuat...</div>
            </div>
        );
    }

    const chartData = cattle.tempHistory.map((t, i) => ({ jam: `${i * 4}:00`, suhu: t }));
    const isAbnormal = cattle.status === 'abnormal';

    return (
        <div className="app-shell">
            <Sidebar />
            <div className="main-content">
                <div
                    onClick={() => router.push('/sapi')}
                    style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6b7280', fontSize: 14, marginBottom: 16, cursor: 'pointer', width: 'fit-content' }}
                >
                    <LuArrowLeft /> Kembali ke daftar sapi
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <h2>{cattle.name}</h2>
                    <span className={`badge ${cattle.status}`}>
                        <span className="dot"></span>
                        {isAbnormal ? 'Abnormal' : 'Normal'}
                    </span>
                </div>
                <p className="page-subtitle">ID: {cattle.id}</p>

                <div className="stat-grid">
                    <div className="stat-card">
                        <div>
                            <div className="label">Suhu tubuh</div>
                            <div className="value" style={{ color: isAbnormal ? '#dc2626' : '#111827' }}>
                                {cattle.temperature}°C
                            </div>
                        </div>
                        <div className={`icon-badge ${isAbnormal ? 'red' : 'blue'}`}><LuThermometer /></div>
                    </div>
                    <div className="stat-card">
                        <div>
                            <div className="label">Aktivitas</div>
                            <div className="value">{cattle.activity}</div>
                        </div>
                        <div className="icon-badge blue"><LuActivity /></div>
                    </div>
                </div>

                <div className="card">
                    <h3 style={{ margin: '0 0 16px' }}>Riwayat suhu tubuh — 24 jam terakhir</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="jam" fontSize={12} stroke="#9ca3af" />
                            <YAxis domain={['auto', 'auto']} fontSize={12} stroke="#9ca3af" />
                            <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #f1f5f9' }} />
                            <Line
                                type="monotone"
                                dataKey="suhu"
                                stroke={isAbnormal ? '#dc2626' : '#16a34a'}
                                strokeWidth={2.5}
                                dot={{ r: 3 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {isAbnormal && (
                    <div className="alert-card" style={{ cursor: 'default' }}>
                        <div className="alert-icon"><LuTriangleAlert /></div>
                        <div>
                            <div className="alert-title" style={{ color: '#dc2626' }}>Peringatan AI</div>
                            <div className="alert-desc">{cattle.alertMessage}</div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}