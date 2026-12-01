import { initialLahan } from '../data/dummyData';

const STORAGE_KEY = 'customLahan';

// Ambil semua lahan: gabungan data dummy (initialLahan) + lahan baru yang
// disimpan user lewat halaman "Gambar Batas Lahan" (tersimpan di localStorage).
export function getAllLahan() {
    if (typeof window === 'undefined') return initialLahan; // guard untuk SSR

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const customLahan = saved ? JSON.parse(saved) : [];
        return [...initialLahan, ...customLahan];
    } catch (err) {
        console.error('Gagal membaca data lahan dari localStorage:', err);
        return initialLahan;
    }
}

// Simpan lahan baru ke localStorage (tidak mengubah initialLahan asli di dummyData.js)
export function saveLahan({ nama, koordinat }) {
    if (typeof window === 'undefined') return;

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const customLahan = saved ? JSON.parse(saved) : [];

        // ID baru: cari id tertinggi dari semua lahan yang ada (dummy + custom), lalu +1
        const allIds = [...initialLahan, ...customLahan].map((l) => l.id);
        const newId = allIds.length > 0 ? Math.max(...allIds) + 1 : 1;

        const newLahan = { id: newId, nama, koordinat };
        const updated = [...customLahan, newLahan];

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return newLahan;
    } catch (err) {
        console.error('Gagal menyimpan lahan ke localStorage:', err);
        return null;
    }
}