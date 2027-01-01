/* ==========================================================================
   PENGATURAN LANYARD
   Ubah nilai di bawah, simpan, lalu refresh browser.
   ========================================================================== */
/* warna lanyard per tema (mengikuti data-tema di <html>) */
const WARNA_LANYARD = {
    terang: { cardColor: '#034078', cardColor2: '#0A1128', strapColor: '#0A1128' },
    gelap:  { cardColor: '#053833', cardColor2: '#09040D', strapColor: '#09040D' }
};

const warnaTemaAktif = () =>
    WARNA_LANYARD[document.documentElement.dataset.tema === 'gelap' ? 'gelap' : 'terang'];

window.LANYARD_CONFIG = {

    /* ---- BENTUK KARTU ---- */
    shape: 'persegi',        // 'persegi' | 'oval' | 'segienam' | 'oktagon' | 'perisai'
    cardWidth: 1.6,          // lebar  (1.1 - 2.6)
    cardHeight: 2.25,        // tinggi (1.1 - 2.8). Samakan dengan lebar untuk kotak / lingkaran
    cornerRadius: 0.3,       // lengkung sudut 0 - 1 (untuk 'persegi' dan 'perisai')
    size: 0.48,              // ukuran kartu di layar (0.15 - 0.9)

    /* ---- WARNA KARTU & TALI ---- */
    ...warnaTemaAktif(),     // cardColor, cardColor2, strapColor: ubah di WARNA_LANYARD (atas)
    prewarm: Object.values(WARNA_LANYARD),   // disiapkan di awal agar ganti tema mulus
    textColor: '#ffffff',
    finish: 'glossy',        // 'glossy' | 'matte' | 'metallic' | 'holographic'

    /* ---- ISI KARTU ---- */
    name: window.KONTEN?.lanyardNama ?? 'Alexander Zean',  // isi '' untuk menghilangkan
    subtitle: '',
    frontImage: alamatGambar(window.KONTEN?.lanyardFoto || '@lanyardDepan'),   // diatur di gambar.js
    backImage: 'A-Z',
    imageFit: 'contain',     // 'contain' = foto utuh, 'cover' = memenuhi area
    imageScale: 1,           // perbesar / perkecil foto
    imageY: 0,               // geser foto: minus = naik, plus = turun (contoh -0.03)

    /* ---- TALI ---- */
    strapText: window.KONTEN?.lanyardTali ?? 'Z',       // tulisan di tali, isi '' untuk polos
    strapImage: '',          // gambar/logo untuk tali (menggantikan tulisan)
    strapWidth: 0.65,        // 0.4 - 2
    strapLength: 0.5,        // 0 (pendek) - 1 (panjang)
    metal: 'silver',         // 'silver' | 'gold' | 'graphite'
    posisiX: 0.77,           // posisi mendatar di desktop: 0.1 (kiri) - 0.9 (kanan)

    /* ---- GERAKAN ---- */
    gravity: 1,              // 0 - 3
    damping: 0.5,            // makin besar, ayunan makin cepat berhenti
    elasticity: 0.5,         // kelenturan tali 0 - 1
    breeze: 0.3,             // goyangan angin 0 - 1
    interactive: true,       // bisa ditarik dan diklik (membalik kartu)
    intro: true              // animasi jatuh saat pertama muncul
};

/* ganti warna langsung saat tema diubah, tanpa refresh */
new MutationObserver(() => {
    const warna = warnaTemaAktif();
    Object.assign(window.LANYARD_CONFIG, warna);   // kalau lanyard belum selesai dimuat
    window.lanyard?.update(warna);                 // kalau lanyard sudah tampil
}).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });