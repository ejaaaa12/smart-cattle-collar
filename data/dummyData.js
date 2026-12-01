export const dummyCattle = [
    {
        id: 'PO-0001', name: 'Sapi #1', status: 'normal',
        temperature: 38.2, activity: 'Grazing',
        lat: -6.9012, lng: 107.6198, lahanId: 1,
        tempHistory: [38.0, 38.1, 38.0, 38.2, 38.1, 38.2, 38.2],
    },
    {
        id: 'PO-0002', name: 'Sapi #2', status: 'normal',
        temperature: 38.4, activity: 'Resting',
        lat: -6.9020, lng: 107.6205, lahanId: 1,
        tempHistory: [38.1, 38.2, 38.3, 38.3, 38.4, 38.4, 38.4],
    },
    {
        id: 'PO-0012', name: 'Sapi #12', status: 'abnormal',
        temperature: 39.8, activity: 'Diam',
        lat: -6.9035, lng: 107.6188, lahanId: 1,
        tempHistory: [38.2, 38.4, 38.6, 38.9, 39.2, 39.5, 39.8],
        alertMessage: 'Suhu naik bertahap 6 jam terakhir disertai aktivitas diam abnormal. Kemungkinan indikasi demam.',
    },
    {
        id: 'PO-0007', name: 'Sapi #7', status: 'abnormal',
        temperature: 38.5, activity: 'Walking',
        lat: -6.9075, lng: 107.6260, lahanId: 2,
        tempHistory: [38.3, 38.4, 38.3, 38.5, 38.4, 38.5, 38.5],
        alertMessage: 'Sapi terdeteksi keluar dari batas lahan sekitar 300 meter.',
    },
    {
        id: 'PO-0003', name: 'Sapi #3', status: 'normal',
        temperature: 38.1, activity: 'Ruminating',
        lat: -6.9018, lng: 107.6210, lahanId: 1,
        tempHistory: [38.0, 38.0, 38.1, 38.1, 38.1, 38.1, 38.1],
    },
];

export const initialLahan = [
    {
        id: 1,
        nama: 'Lahan Utara',
        koordinat: [
            [-6.9000, 107.6180],
            [-6.9005, 107.6220],
            [-6.9040, 107.6225],
            [-6.9045, 107.6185],
        ],
    },
    {
        id: 2,
        nama: 'Lahan Selatan',
        koordinat: [
            [-6.9060, 107.6240],
            [-6.9065, 107.6280],
            [-6.9090, 107.6285],
            [-6.9095, 107.6245],
        ],
    },
];