import Sidebar from '../../components/Sidebar';
import { dummyCattle } from '../../data/dummyData';
import { useRouter } from 'next/router';
import { GiCow } from 'react-icons/gi';

export default function SapiList() {
    const router = useRouter();

    return (
        <div className="app-shell">
            <Sidebar />
            <div className="main-content">
                <h2>Daftar Sapi</h2>
                <p className="page-subtitle">{dummyCattle.length} ekor sapi terdaftar</p>

                {dummyCattle.map((c) => (
                    <div
                        key={c.id}
                        className="list-item"
                        onClick={() => router.push(`/sapi/${c.id}`)}
                    >
                        <div className="list-item-left">
                            <div className={`avatar-circle ${c.status}`}>
                                <GiCow color={c.status === 'normal' ? '#16a34a' : '#dc2626'} />
                            </div>
                            <div>
                                <div className="cattle-name">{c.name}</div>
                                <div className="cattle-meta">{c.temperature}°C • {c.activity}</div>
                            </div>
                        </div>
                        <span className={`badge ${c.status}`}>
                            <span className="dot"></span>
                            {c.status === 'normal' ? 'Normal' : 'Abnormal'}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}