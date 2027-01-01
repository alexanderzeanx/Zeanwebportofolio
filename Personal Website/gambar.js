/* ==========================================================================
   PENGATURAN GAMBAR
   Semua gambar website diatur di sini. Cukup ganti nama file di dalam tanda
   kutip. File ini harus dimuat SEBELUM script.js.
   ========================================================================== */

// Folder tempat semua file gambar disimpan (akhiri dengan /)
const FOLDER_GAMBAR = 'Gambar/';

const GAMBAR = {
    // Home
    heroBackground: 'bgr-hero.webp',
    lanyardDepan:    'avt-about.webp',
    lanyardBelakang: '',   // '' = sama dengan depan

    // About
    fotoAbout: 'avt-about.webp',

    // Skill: logo software (taruh filenya di folder gambar/)
    logoExcel: 'logo-excel.webp',
    logoWord: 'logo-word.webp',
    logoMyob: 'logo-myob.webp',
    logoAccurate: 'logo-accurate.webp',

    logoCompany1: 'logo-ptpos.webp',

    // Experience: foto slide di tiap kartu
    pengalaman1a: 'dokumentasi1-pkl.jpg',
    pengalaman1b: 'dokumentasi1-pkl.jpg',

    // Education: logo di kartu
    logoSd:  'tutwuri.webp',
    logoSmp: 'tutwuri.webp',
    logoSmk: 'logo-smk.webp',

    // Sertifikat
    sertifikat1: 'certificate-coursera1.png',
    sertifikat2: 'certificate-coursera2.jpg',
    sertifikat3: 'sertifikat/sertifikat-3.webp',
    sertifikat4: 'sertifikat/sertifikat-4.webp',

    // Project
    project1: 'project1.webp',
    project2: 'project2.webp',
    project3: 'project3.webp',

};

/* gambar yang diunggah owner sudah berupa alamat lengkap */
function alamatGambar(nama) {
    if (nama.startsWith('@')) nama = GAMBAR[nama.slice(1)] || '';
    return /^(https?:|data:)/.test(nama) ? nama : FOLDER_GAMBAR + nama;
}

/* Memasang gambar ke elemen yang punya atribut data-gambar="namaDiAtas" */
document.querySelectorAll('[data-gambar], [data-url]').forEach((el) => {
    const nama = el.dataset.url || GAMBAR[el.dataset.gambar];
    if (!nama) {
        console.warn('Gambar belum diatur:', el.dataset.gambar);
        return;
    }
    const file = alamatGambar(nama);

    if (el.tagName === 'IMG') el.src = file;                    // <img>
    else if (el.tagName === 'LI') el.dataset.img = file;        // data sertifikat & project
    else el.style.backgroundImage = `url("${file}")`;           // latar belakang
});
