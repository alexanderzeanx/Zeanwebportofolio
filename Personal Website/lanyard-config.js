/* ==========================================================================
   PENGATURAN LANYARD
   Ubah nilai di bawah, simpan, lalu refresh browser.
   ========================================================================== */
window.LANYARD_CONFIG = {

    /* ---- BENTUK KARTU ---- */
    shape: 'persegi',        // 'persegi' | 'oval' | 'segienam' | 'oktagon' | 'perisai'
    cardWidth: 1.6,          // lebar  (1.1 - 2.6)
    cardHeight: 2.25,        // tinggi (1.1 - 2.8). Samakan dengan lebar untuk kotak / lingkaran
    cornerRadius: 0.3,       // lengkung sudut 0 - 1 (untuk 'persegi' dan 'perisai')
    size: 0.48,              // ukuran kartu di layar (0.15 - 0.9)

    /* ---- WARNA KARTU ---- */
    cardColor: '#bfa5eb',    // warna utama
    cardColor2: '#4c1d95',   // warna kedua untuk gradasi, isi '' kalau mau polos
    textColor: '#ffffff',
    finish: 'glossy',        // 'glossy' | 'matte' | 'metallic' | 'holographic'

    /* ---- ISI KARTU ---- */
    name: 'Alexander Zean',  // isi '' untuk menghilangkan
    subtitle: '',
    frontImage: FOLDER_GAMBAR + GAMBAR.lanyardDepan,   // diatur di gambar.js
    backImage: 'A-Z',
    imageFit: 'contain',     // 'contain' = foto utuh, 'cover' = memenuhi area
    imageScale: 1,           // perbesar / perkecil foto
    imageY: 0,               // geser foto: minus = naik, plus = turun (contoh -0.03)

    /* ---- TALI ---- */
    strapColor: '#19191b',
    strapText: 'Z',       // tulisan di tali, isi '' untuk polos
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