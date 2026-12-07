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
      <div className="app-shell" style={{ backgroundColor: '#F4F2EC' }}>
        <Sidebar />
        <div className="main-content" style={{ marginLeft: 0, width: '100%', padding: '16px 18px', color: '#5b6475' }}>
          Memuat...
        </div>
      </div>
    );
  }

  const chartData = cattle.tempHistory.map((t, i) => ({ jam: `${i * 4}:00`, suhu: t }));
  const isAbnormal = cattle.status === 'abnormal';

  return (
    <div className="app-shell" style={{ backgroundColor: '#F4F2EC' }}>
      <Sidebar />

      <div
        className="main-content"
        style={{
          marginLeft: 0,
          width: '100%',
          padding: '16px 18px',
        }}
      >
        {/* Tombol Kembali */}
        <div
          onClick={() => router.push('/sapi')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: '#2F5D56',
            fontWeight: 600,
            fontSize: 13.5,
            marginBottom: 12,
            cursor: 'pointer',
            padding: '6px 12px',
            borderRadius: '8px',
            backgroundColor: 'rgba(94, 140, 123, 0.14)',
            border: '1px solid rgba(94, 140, 123, 0.3)',
          }}
        >
          <LuArrowLeft size={16} /> Kembali ke daftar sapi
        </div>

        {/* Header Detail Sapi */}
        <div
          style={{
            background: 'linear-gradient(125deg, #10172E 0%, #1d3540 52%, #2F5D56 100%)',
            borderRadius: '14px',
            padding: '16px 20px',
            color: '#F4F2EC',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '12px',
            border: '1px solid rgba(94, 140, 123, 0.28)',
            boxShadow: '0 8px 22px -12px rgba(16, 23, 46, 0.3)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h2 style={{ color: '#ffffff', margin: 0, fontSize: '21px' }}>{cattle.name}</h2>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '12px',
                  fontWeight: 600,
                  backgroundColor: isAbnormal ? 'rgba(217, 119, 106, 0.24)' : 'rgba(94, 140, 123, 0.24)',
                  border: isAbnormal ? '1px solid rgba(217, 119, 106, 0.5)' : '1px solid rgba(138, 181, 165, 0.5)',
                  color: isAbnormal ? '#f5b8b0' : '#a7d3c3',
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: isAbnormal ? '#D9776A' : '#8AB5A5',
                  }}
                />
                {isAbnormal ? 'Abnormal' : 'Normal'}
              </span>
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '12.5px', margin: '4px 0 0' }}>
              ID Perangkat: <strong style={{ color: '#E3B766' }}>{cattle.id}</strong>
            </p>
          </div>
        </div>

        {/* Kartu Suhu & Aktivitas */}
        <div
          className="stat-grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            marginBottom: '12px',
          }}
        >
          <div
            className="stat-card"
            style={{
              borderLeft: isAbnormal ? '4px solid #D9776A' : '4px solid #5B87A6',
            }}
          >
            <div>
              <div className="label">Suhu tubuh</div>
              <div className="value" style={{ color: isAbnormal ? '#a6463a' : '#10172E' }}>
                {cattle.temperature}°C
              </div>
            </div>
            <div className={`icon-badge ${isAbnormal ? 'red' : 'blue'}`}>
              <LuThermometer size={20} />
            </div>
          </div>

          <div
            className="stat-card"
            style={{
              borderLeft: '4px solid #9A8FBF',
            }}
          >
            <div>
              <div className="label">Aktivitas</div>
              <div className="value" style={{ color: '#10172E' }}>{cattle.activity}</div>
            </div>
            <div className="icon-badge lavender">
              <LuActivity size={20} />
            </div>
          </div>
        </div>

        {/* Grafik Riwayat Suhu */}
        <div className="card">
          <h3 style={{ margin: '0 0 14px', color: '#10172E' }}>Riwayat suhu tubuh — 24 jam terakhir</h3>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e6e2d8" />
              <XAxis dataKey="jam" fontSize={12} stroke="#5b6475" />
              <YAxis domain={['auto', 'auto']} fontSize={12} stroke="#5b6475" />
              <Tooltip
                contentStyle={{
                  borderRadius: 10,
                  border: '1px solid #e6e2d8',
                  backgroundColor: '#ffffff',
                  color: '#10172E',
                }}
              />
              <Line
                type="monotone"
                dataKey="suhu"
                stroke={isAbnormal ? '#D9776A' : '#5E8C7B'}
                strokeWidth={2.8}
                dot={{ r: 3.5, fill: isAbnormal ? '#D9776A' : '#2F5D56' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Peringatan AI jika Abnormal */}
        {isAbnormal && (
          <div className="alert-card" style={{ cursor: 'default' }}>
            <div className="alert-icon">
              <LuTriangleAlert size={18} />
            </div>
            <div>
              <div className="alert-title" style={{ color: '#a6463a' }}>Peringatan AI</div>
              <div className="alert-desc">{cattle.alertMessage}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}