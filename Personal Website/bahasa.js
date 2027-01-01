/* Ganti bahasa ID / EN.
   Menambah teks baru: tambahkan satu baris ['Indonesia', 'English'] di KAMUS.
   Teks harus sama persis dengan yang ada di halaman. */
const KAMUS = [
    ['Beranda', 'Home'], ['Tentang', 'About'], ['Pengalaman', 'Experience'],
    ['Pendidikan', 'Education'], ['Proyek', 'Project'], ['Kontak', 'Contact'],
    ['Halo, saya Alexander Zean', "Hi, it's Alexander Zean"], ['Halo, saya', "Hi, I'm"],
    ['Fresh graduate lulusan Akuntansi dengan pemahaman mengenai prinsip dasar akuntansi dan pelaporan keuangan serta memiliki minat di bidang keuangan',
     'Accounting fresh graduate with an understanding of basic accounting principles and financial reporting, and an interest in finance'],
    ['Unduh CV Saya', 'Download My CV'],
    // About
    ['Tentang Saya', 'About Me'],
    ['Fresh Graduate SMK Akuntansi.', 'Fresh Graduate Accounting Major.'],
    ['Jurusan', 'Major'], ['Akuntansi', 'Accounting'], ['Lulus', 'Graduation'], ['PKL', 'Internship'],
    ['Lulusan Akuntansi SMKN 1 Rongawi. Memiliki minat pada pelaporan keuangan, pencatatan transaksi, dan analisis data. Senang mempelajari hal baru, bekerja dalam tim, serta berkontribusi di lingkungan kerja yang profesional.',
     'Accounting graduate of SMKN 1 Rongawi with an interest in financial reporting, transaction recording, and data analysis. I enjoy learning new things, working in a team, and contributing to a professional workplace.'],
    ['Lebih Detail', 'More Detail'], ['Ingin tahu lebih lanjut?', 'Want to know more?'], ['Hubungi saya', 'Contact me'],
    ['Fokus Saat Ini', 'Current Focus'], ['Pencatatan Transaksi', 'Transaction Recording'], ['Jurnal & Bukti Transaksi', 'Journals & Transaction Records'],
    ['Pelaporan Keuangan', 'Financial Reporting'], ['Laporan & Ketelitian', 'Reports & Accuracy'],
    ['Analisis Data', 'Data Analysis'], ['Excel & Visualisasi', 'Excel & Visualization'],
    ['Foto Alexander Zean', 'Photo of Alexander Zean'],
    ['Saya lulusan Akuntansi SMKN 1 Rongawi dengan pemahaman mengenai prinsip dasar akuntansi dan pelaporan keuangan. Saya memiliki minat di bidang keuangan, terutama pencatatan transaksi dan analisis data.',
     'I am an Accounting graduate of SMKN 1 Rongawi with an understanding of basic accounting principles and financial reporting. I am interested in finance, especially transaction recording and data analysis.'],
    ['Selama praktik kerja lapangan di divisi Sentral Layanan Pelanggan Korporat (SLPK), saya mempelajari alur kerja harian, beradaptasi dengan lingkungan perusahaan, serta menginput data resi melalui aplikasi POS dan Excel.',
     'During my internship in the Corporate Customer Service Center (SLPK) division, I learned the daily workflow, adapted to the company environment, and entered receipt data using the POS application and Excel.'],
    ['Saya menggunakan Microsoft Excel, Microsoft Word, MYOB Accounting, dan Accurate Online. Saya teliti, senang mempelajari hal baru, dan siap bekerja dalam tim.',
     'I use Microsoft Excel, Microsoft Word, MYOB Accounting, and Accurate Online. I am meticulous, enjoy learning new things, and am ready to work in a team.'],
    // Experience
    ['Pengalaman', 'Experience'],
    ['Praktik kerja lapangan di bidang layanan pelanggan korporat.', 'Field internship in corporate customer service.'],
    ['Lihat Semua Pengalaman', 'View All Experience'], ['Tampilkan Lebih Sedikit', 'Show Less'],
    ['Sentral Layanan Pelanggan Korporat (SLPK)', 'Corporate Customer Service Center (SLPK)'],
    ['Praktik Kerja Lapangan (PKL)', 'Field Internship (PKL)'],
    ['Desember 2026 — Maret 2027', 'December 2026 — March 2027'],
    ['Penginputan Data Resi & Penempelan Resi', 'Receipt Data Entry & Labeling'],
    ['Mempelajari alur kerja harian, beradaptasi dengan lingkungan perusahaan, serta mengikuti instruksi pembimbing. Menginput data resi melalui aplikasi POS dan Excel untuk pembuatan resi, lalu menempelkan resi ke surat secara cepat dan tepat.',
     'Learned the daily workflow, adapted to the company environment, and followed my supervisor’s instructions. Entered receipt data in the POS application and Excel to create receipts, then attached them to letters quickly and accurately.'],
    ['Foto kegiatan PKL 1', 'Internship activity photo 1'], ['Foto kegiatan PKL 2', 'Internship activity photo 2'],
    ['Gambar sebelumnya', 'Previous image'], ['Gambar berikutnya', 'Next image'],
    // Bagian lain
    ['Ayo Mulai', "Let's Go"],
    ['Pengalaman Saya', 'My Experience'],
    ['Pendidikan Saya', 'My Education'], ['Sertifikat Saya', 'My Certificate'], ['Proyek Saya', 'My Projects'],
    ['Mencatat transaksi keuangan dengan software MYOB Accounting', 'Recording financial transactions with MYOB Accounting'],
    ['Menginput data resi secara cepat dan tepat.', 'Entering receipt data quickly and accurately.'],
    ['Input Data', 'Data Entry'], 
    ['Visualisasi Data', 'Data Visualization'], 
    ['Fokus pendidikan dasar: membaca, menulis, berhitung, kedisiplinan.', 'Elementary focus: reading, writing, arithmetic, discipline.'],
    ['Fokus pendidikan menengah pertama: wawasan umum, berpikir kritis, kerja sama tim.', 'Junior high focus: general knowledge, critical thinking, teamwork.'],
    ['Jurusan Akuntansi: dasar-dasar akuntansi, laporan keuangan, dan pencatatan transaksi.', 'Accounting major: accounting basics, financial statements, and transaction recording.'],
    ['Laporan Keuangan Perusahaan Dagang', 'Trading Company Financial Statements'],
    ['Dashboard Penjualan Excel', 'Excel Sales Dashboard'],
    ['Pencatatan Transaksi dengan Software Akuntansi', 'Recording Transactions with Accounting Software'],
    ['Menyusun siklus akuntansi lengkap perusahaan dagang, dari jurnal hingga laporan keuangan.', 'Prepared a full accounting cycle for a trading company, from journals to financial statements.'],
    ['Merangkum data penjualan bulanan ke dalam dashboard yang mudah dibaca.', 'Summarized monthly sales data into an easy-to-read dashboard.'],
    ['Mencatat transaksi harian dan membuat laporan menggunakan software akuntansi.', 'Recorded daily transactions and produced reports using accounting software.'],
    ['Lihat Detail', 'View Details'],
    ['Mari Bekerja', "Let's Work"], ['Sama', 'Together'],
    ['Tertarik bekerja sama? Hubungi saya.', 'Interested in working together? Contact me.'],
    ['Saya terbuka untuk posisi full-time maupun magang. Silakan pilih kanal kontak yang paling nyaman untuk Anda, dan saya akan membalas secepatnya.',
     'I am open to full-time and internship positions. Choose whichever contact channel suits you, and I will reply as soon as possible.'],
    ['Terbuka untuk Full-Time & Magang', 'Open to Full-Time & Internship'],
    ['Ganti tema', 'Toggle theme'], ['Buka menu', 'Open menu'], ['Tutup menu', 'Close menu'], ['Tutup', 'Close'],
    // Sertifikat & Project
    ['Sertifikat', 'Certificates'], ['Sertifikat sebelumnya', 'Previous certificate'], ['Sertifikat berikutnya', 'Next certificate'],
    ['Nama Sertifikat 2', 'Certificate Name 2'], ['Nama Sertifikat 3', 'Certificate Name 3'], ['Nama Sertifikat 4', 'Certificate Name 4'],
    ['Penerbit · 2025', 'Issuer · 2025'], ['Penerbit · 2026', 'Issuer · 2026'],
    ['Tulis deskripsi singkat sertifikat ini: apa yang dipelajari atau dibuktikan.', 'Write a short description of this certificate: what was learned or proven.'],
    ['Judul Kartu 1', 'Card Title 1'], ['Judul Kartu 2', 'Card Title 2'], ['Judul Kartu 3', 'Card Title 3'],
    ['Judul Kartu 4', 'Card Title 4'], ['Judul Kartu 5', 'Card Title 5'], ['Judul Kartu 6', 'Card Title 6'],
    // Contact
    ['Hubungi lewat WhatsApp', 'Contact via WhatsApp'], ['Hubungi lewat Telegram', 'Contact via Telegram'],
    ['Kirim email', 'Send an email'], ['Buka profil LinkedIn', 'Open LinkedIn profile'],
    // CV di pop-up
    ['Cetak / Simpan PDF', 'Print / Save PDF'], ['Fresh Graduate Akuntansi', 'Accounting Fresh Graduate'],
    ['Ringkasan Profesional', 'Professional Summary'], ['Pendidikan & Pengalaman', 'Education & Experience'], ['Keahlian', 'Skills'],
    ['Jurusan Akuntansi', 'Accounting Major'],
    ['Mempelajari dasar-dasar akuntansi, laporan keuangan, dan pencatatan transaksi.', 'Studied accounting basics, financial statements, and transaction recording.'],
    ['Menginput data resi melalui aplikasi POS dan Excel.', 'Entered receipt data using the POS application and Excel.'],
    ['Menempelkan resi ke surat secara cepat dan tepat.', 'Attached receipts to letters quickly and accurately.'],
    ['Microsoft Excel dan Microsoft Word', 'Microsoft Excel and Microsoft Word'],
    ['MYOB Accounting dan Accurate Online', 'MYOB Accounting and Accurate Online'],
    // Kartu project
    ['Siklus Akuntansi · Perusahaan Dagang', 'Accounting Cycle · Trading Company'],
    ['Visualisasi Data · Microsoft Excel', 'Data Visualization · Microsoft Excel'],
    ['Pencatatan · Software Akuntansi', 'Bookkeeping · Accounting Software'],
    ['Jurnal', 'Journals'], ['Buku Besar', 'General Ledger'], ['Laporan Keuangan', 'Financial Statements'],
    ['Berkarir di bidang', 'Building a career in'],
];

const cari = new Map();
KAMUS.concat(window.KAMUS_TAMBAHAN || []).forEach(([id, en]) => { const p = { id, en }; cari.set(id, p); cari.set(en, p); });

let bahasa = 'id';
try { if (localStorage.getItem('bahasa') === 'en') bahasa = 'en'; } catch (e) {}

// label yang isinya berubah-ubah (nomor gambar, nama sertifikat)
const POLA = {
    en: [[/^Gambar (\d+)$/, 'Image $1'], [/^Tampilkan (.+)$/, 'Show $1']],
    id: [[/^Image (\d+)$/, 'Gambar $1'], [/^Show (.+)$/, 'Tampilkan $1']],
};

function terjemahkan(teks) {
    const inti = teks.replace(/\s+/g, ' ').trim();
    const p = cari.get(inti);
    let hasil = p && p[bahasa];
    if (!p) {
        const aturan = POLA[bahasa].find(([re]) => re.test(inti));
        if (aturan) {
            const [re, ganti] = aturan;
            const [, isi] = inti.match(re);
            const nama = cari.get(isi);
            hasil = ganti.replace('$1', nama ? nama[bahasa] : isi);
        }
    }
    if (!hasil || hasil === inti) return null; // tidak perlu diubah
    return teks.match(/^\s*/)[0] + hasil + teks.match(/\s*$/)[0];
}

function terapkan() {
    document.documentElement.lang = bahasa;
    const jalan = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (jalan.nextNode()) {
        const baru = terjemahkan(jalan.currentNode.nodeValue);
        if (baru !== null) jalan.currentNode.nodeValue = baru;
    }
    ['aria-label', 'alt'].forEach((atribut) => {
        document.querySelectorAll(`[${atribut}]`).forEach((el) => {
            const baru = terjemahkan(el.getAttribute(atribut));
            if (baru !== null) el.setAttribute(atribut, baru);
        });
    });
    document.querySelectorAll('.nav__lang').forEach((b) => {
        const label = bahasa === 'id' ? 'Ganti ke bahasa Inggris' : 'Switch to Indonesian';
        // hanya diubah kalau berbeda, supaya MutationObserver tidak berputar terus
        if (b.getAttribute('aria-label') !== label) b.setAttribute('aria-label', label);
    });
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav__lang')) return;
    bahasa = bahasa === 'id' ? 'en' : 'id';
    try { localStorage.setItem('bahasa', bahasa); } catch (err) {}
    window.denganTransisi ? window.denganTransisi(terapkan) : terapkan();
});

if (!window.MODE_OWNER) {
terapkan();
// teks yang dibuat lewat JavaScript (kartu proyek, pop-up, dll.) ikut diterjemahkan
new MutationObserver(terapkan).observe(document.body, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ['aria-label', 'alt'],
});
}