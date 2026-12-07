import Sidebar from '../../components/Sidebar';
import { dummyCattle } from '../../data/dummyData';
import { useRouter } from 'next/router';
import { GiCow } from 'react-icons/gi';
import { LuChevronRight, LuThermometer, LuActivity } from 'react-icons/lu';

export default function SapiList() {
  const router = useRouter();

  const normalCount = dummyCattle.filter((c) => c.status === 'normal').length;
  const abnormalCount = dummyCattle.length - normalCount;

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
        {/* Header Ringkas */}
        <div
          style={{
            background: 'linear-gradient(125deg, #10172E 0%, #1d3540 52%, #2F5D56 100%)',
            borderRadius: '14px',
            padding: '18px 22px',
            color: '#F4F2EC',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '12px',
            border: '1px solid rgba(94, 140, 123, 0.28)',
            boxShadow: '0 8px 22px -12px rgba(16, 23, 46, 0.3)',
          }}
        >
          <div>
            <h2 style={{ color: '#ffffff', fontSize: '21px', margin: 0 }}>
              Daftar Sapi Terdaftar
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '13px', margin: '3px 0 0' }}>
              {dummyCattle.length} ekor ternak terpasang Smart Cattle Collar
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span
              style={{
                backgroundColor: 'rgba(94, 140, 123, 0.22)',
                border: '1px solid rgba(138, 181, 165, 0.45)',
                color: '#a7d3c3',
                fontSize: '12px',
                fontWeight: 600,
                padding: '4px 11px',
                borderRadius: '999px',
              }}
            >
              {normalCount} Normal
            </span>
            {abnormalCount > 0 && (
              <span
                style={{
                  backgroundColor: 'rgba(217, 119, 106, 0.22)',
                  border: '1px solid rgba(217, 119, 106, 0.45)',
                  color: '#f5b8b0',
                  fontSize: '12px',
                  fontWeight: 600,
                  padding: '4px 11px',
                  borderRadius: '999px',
                }}
              >
                {abnormalCount} Abnormal
              </span>
            )}
          </div>
        </div>

        {/* Daftar Kartu Sapi */}
        {dummyCattle.map((c) => {
          const isNormal = c.status === 'normal';
          return (
            <div
              key={c.id}
              className="list-item"
              onClick={() => router.push(`/sapi/${c.id}`)}
              style={{
                borderLeft: isNormal ? '4px solid #5E8C7B' : '4px solid #D9776A',
                backgroundColor: isNormal ? '#ffffff' : '#fffbfa',
              }}
            >
              <div className="list-item-left">
                <div className={`avatar-circle ${c.status}`}>
                  <GiCow size={22} color={isNormal ? '#2F5D56' : '#D9776A'} />
                </div>
                <div>
                  <div className="cattle-name">{c.name}</div>
                  <div
                    className="cattle-meta"
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#5B87A6', fontWeight: 500 }}>
                      <LuThermometer size={13} /> {c.temperature}°C
                    </span>
                    <span style={{ color: '#cbd5e1' }}>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#6d6296', fontWeight: 500 }}>
                      <LuActivity size={13} /> {c.activity}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className={`badge ${c.status}`}>
                  <span className="dot"></span>
                  {isNormal ? 'Normal' : 'Abnormal'}
                </span>
                <LuChevronRight size={18} color="#94A3B8" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}