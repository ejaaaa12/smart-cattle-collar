// Fungsi murni untuk menghitung luas polygon (lat/lng) dalam hektar.
// Sengaja dipisah dari FieldMapOverview.js supaya file ini TIDAK menyentuh
// library leaflet sama sekali, sehingga aman di-import secara static
// (tanpa dynamic/ssr:false) di halaman manapun, termasuk saat SSR.
export function hitungLuasHektar(coordinates) {
    if (!coordinates || coordinates.length < 3) return 0;
    const R = 6378137; // radius bumi, meter
    let area = 0;
    const n = coordinates.length;

    for (let i = 0; i < n; i++) {
        const [lat1, lng1] = coordinates[i];
        const [lat2, lng2] = coordinates[(i + 1) % n];
        area += (lng2 - lng1) * (Math.PI / 180) *
            (2 + Math.sin(lat1 * Math.PI / 180) + Math.sin(lat2 * Math.PI / 180));
    }
    area = Math.abs((area * R * R) / 2);
    return area / 10000; // konversi m² ke hektar
}