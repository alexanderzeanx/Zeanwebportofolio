/* Daftar bagian website yang bisa diubah owner. Dipakai oleh website (konten.js)
   dan halaman owner (owner.js). Nilai bawaan dibaca langsung dari index.html. */
const F = (k, label, sel, jenis = 'teks', lain = {}) => ({ k, label, sel, jenis, ...lain });
const nav = (id, label) => F('nav_' + id, label, `.nav__link[href="#${id}"]`);

const FOTO_PENGALAMAN = [
    F('logo', 'Logo perusahaan', '.experience__logo', 'gambar'),
    F('perusahaan', 'Perusahaan', '.experience__company span'),
    F('tempat', 'Divisi', '.experience__place'),
    F('posisi', 'Posisi', '.experience__role'),
    F('tanggal', 'Periode', '.experience__date'),
    F('fokus', 'Tugas utama', '.experience__focus'),
    F('desk', 'Deskripsi', '.experience__desc', 'panjang'),
    F('foto', 'Foto kegiatan', '.experience__track', 'galeri'),
];

const SKEMA = [
    { judul: 'Umum & Navigasi', isi: [
        F('tab', 'Judul tab browser', 'title', 'polos'),
        F('pembuka', 'Teks layar pembuka (maks. sekitar 25 huruf)', '.preloader__teks, .preloader__isi span'),
        F('logoNav', 'Nama di navbar', '.nav__logo'),
        nav('hero', 'Menu 1'), nav('about', 'Menu 2'), nav('experience', 'Menu 3'),
        nav('education', 'Menu 4'), nav('project', 'Menu 5'), nav('contact', 'Menu 6'),
    ] },
    { judul: 'Home', isi: [
        F('sapaan', 'Sapaan', '.hero__greeting'),
        F('nama', 'Nama', '.hero__name'),
        F('labelBidang', 'Label bidang', '.hero__subtitle-label'),
        F('kata1', 'Kata mengetik 1', null, 'teks', { awal: { id: 'AKUNTANSI', en: 'ACCOUNTING' } }),
        F('kata2', 'Kata mengetik 2', null, 'teks', { awal: { id: 'KEUANGAN', en: 'FINANCE' } }),
        F('lokasi', 'Lokasi', '.hero__location'),
        F('deskHero', 'Deskripsi', '.hero__description span', 'panjang'),
        F('lanyardNama', 'Nama di kartu lanyard', null, 'polos', { awal: 'Alexander Zean' }),
        F('lanyardTali', 'Tulisan di tali lanyard', null, 'polos', { awal: 'Z' }),
        F('lanyardFoto', 'Foto kartu lanyard', null, 'gambar', { awal: '@lanyardDepan' }),
    ] },
    { judul: 'About', isi: [
        F('aboutLabel', 'Label kecil', '.about__eyebrow:not(.about__eyebrow--focus)'),
        F('headline', 'Judul', '.about__headline'),
        F('aboutNama', 'Nama', '.about__name'),
        F('stat1a', 'Info 1: label', '.about__stats div:nth-child(1) dt'),
        F('stat1b', 'Info 1: isi', '.about__stats div:nth-child(1) dd'),
        F('stat2a', 'Info 2: label', '.about__stats div:nth-child(2) dt'),
        F('stat2b', 'Info 2: isi', '.about__stats div:nth-child(2) dd'),
        F('aboutLokasi', 'Lokasi', '.about__location'),
        F('aboutTeks', 'Deskripsi', '.about__text', 'panjang'),
        F('aboutTanya', 'Ajakan', '.about__contact'),
        F('aboutHubungi', 'Teks tautan ajakan', '.about__contact a'),
        F('fokusLabel', 'Label fokus', '.about__eyebrow--focus'),
        F('fotoAbout', 'Foto', '.about__photo', 'gambar'),
        F('fokus', 'Card fokus', '.about__focus', 'card', { item: 'li', fields: [
            F('judul', 'Judul', 'strong'), F('sub', 'Keterangan', 'small'),
            F('ikon', 'Ikon (class Font Awesome)', '.about__focus-icon i', 'atribut', { atr: 'class' }),
        ] }),
    ] },
    { judul: 'Skills', isi: [
        F('skillJudul', 'Judul', '.skills__title'),
        F('skillIntro', 'Pengantar', '.skills__intro', 'panjang'),
        F('skills', 'Card skill', '.skills__list', 'card', { item: '.skills__item', fields: [
            F('nama', 'Nama', 'strong'), F('desk', 'Deskripsi', '.skills__desc p', 'panjang'),
            F('logo', 'Logo', '.skills__logo img', 'gambar'),
            F('huruf', 'Huruf pengganti logo', '.skills__logo', 'atribut', { atr: 'data-huruf' }),
        ] }),
    ] },
    { judul: 'Pop-up CV', isi: [
        F('cvFile', 'File CV (PDF)', '.cv-print', 'berkas', { atr: 'href' }),
        F('cvFoto', 'Foto', '.about-popup__avatar', 'gambar'),
        F('cvNama', 'Nama', '.cv-name'),
        F('cvPeran', 'Peran', '.cv-role'),
        F('cvJudul1', 'Judul bagian 1', '.about-popup__body > .cv-title:nth-of-type(1)'),
        F('cvRingkasan', 'Ringkasan', '.about-popup__body > p', 'panjang'),
        F('cvJudul2', 'Judul bagian 2', '.about-popup__body > .cv-title:nth-of-type(2)'),
        F('cvItem', 'Riwayat', '.about-popup__body', 'card', { item: '.cv-item', fields: [
            F('judul', 'Judul', '.cv-label'), F('tempat', 'Tempat', 'small'), F('waktu', 'Waktu', 'time'),
            F('poin', 'Poin (satu per baris)', 'ul', 'baris'),
        ] }),
        F('cvJudul3', 'Judul bagian 3', '.about-popup__body > .cv-title:nth-of-type(3)'),
        F('cvAhli', 'Keahlian (satu per baris)', '.about-popup__body > ul', 'baris'),
    ] },
    { judul: 'Experience', isi: [
        F('expJudul', 'Judul', '.experience__title'),
        F('expMagang', 'Tombol magang', '.experience__filter [data-jenis="magang"]'),
        F('expKerja', 'Tombol kerja', '.experience__filter [data-jenis="kerja"]'),
        F('expAwal', 'Jumlah card sebelum tombol "Lihat Semua"', '.experience__toggle', 'atribut', { atr: 'data-awal', awal: '2', angka: true }),
        F('magang', 'Card magang', '.experience__list[data-jenis="magang"]', 'card', { item: '.experience__card', fields: FOTO_PENGALAMAN }),
        F('kerja', 'Card kerja', '.experience__list[data-jenis="kerja"]', 'card', { item: '.experience__card', fields: FOTO_PENGALAMAN }),
    ] },
    { judul: 'Education', isi: [
        F('eduJudul', 'Judul', '.education__title'),
        F('eduDesk', 'Deskripsi', '.education__desc', 'panjang'),
        F('edu', 'Card pendidikan', '.education__timeline', 'card', { item: '.education__item', fields: [
            F('periode', 'Periode', '.education__period'), F('jenjang', 'Jenjang', '.education__period span'),
            F('nama', 'Nama sekolah', '.education__card-name'), F('desk', 'Deskripsi', '.education__card-desc', 'panjang'),
            F('logo', 'Logo', '.education__card-icon', 'gambar'),
            F('judulDetail', 'Judul detail', '.education__detail-title'),
            F('detail', 'Detail (satu per baris, kosong = tanpa tombol detail)', '.education__detail-list', 'baris'),
            F('kini', 'Tandai sebagai pendidikan saat ini', '', 'kelas', { kelas: 'education__item--kini' }),
        ] }),
    ] },
    { judul: 'Sertifikat', isi: [
        F('sertJudul', 'Judul', '.certificate__header h1'),
        F('sertifikat', 'Card sertifikat', '#certificate-data', 'card', { item: 'li', fields: [
            F('nama', 'Nama', '', 'atribut', { atr: 'data-name' }),
            F('meta', 'Penerbit · tahun', '', 'atribut', { atr: 'data-meta' }),
            F('desk', 'Deskripsi', '', 'atribut', { atr: 'data-desc' }),
            F('gambar', 'Gambar', '', 'gambar'),
        ] }),
    ] },
    { judul: 'Project', isi: [
        F('projJudul', 'Judul', '.project__title'),
        F('project', 'Card project', '#project-data', 'card', { item: 'li', fields: [
            ...[['title', 'Nama'], ['kategori', 'Kategori'], ['peran', 'Peran'], ['tech', 'Alat (pisahkan dengan koma)'],
                ['year', 'Tahun'], ['desc', 'Deskripsi'], ['live', 'Link hasil'], ['repo', 'Link GitHub']]
                .map(([k, l]) => F(k, l, '', 'atribut', { atr: 'data-' + k })),
            F('gambar', 'Gambar', '', 'gambar'),
            F('foto', 'Foto di pop-up', '.project__foto', 'galeri'),
            F('label', 'Judul tiap foto (pisahkan dengan koma)', '', 'atribut', { atr: 'data-label' }),
            F('tantangan', 'Tantangan', '', 'atribut', { atr: 'data-tantangan' }),
            F('solusi', 'Solusi', '', 'atribut', { atr: 'data-solusi' }),
        ] }),
    ] },
    { judul: 'Contact', isi: [
        F('kontakJudul', 'Judul', '.contact__title'),
        F('kontakAksen', 'Judul (kata berwarna)', '.contact__title-accent'),
        F('kontakSub', 'Subjudul', '.contact__subtitle'),
        F('kontakTeks', 'Deskripsi', '.contact__text', 'panjang'),
        F('kontakStatus', 'Status', '.contact__status'),
        F('kontak', 'Card kontak', '.contact__list', 'card', { item: 'li', fields: [
            F('label', 'Label', '.contact__label'), F('nilai', 'Yang ditampilkan', '.contact__value'),
            F('link', 'Alamat tujuan (https:// atau mailto:)', '.contact__link', 'atribut', { atr: 'href' }),
            F('ikon', 'Ikon (class Font Awesome)', '.contact__icon i', 'atribut', { atr: 'class' }),
        ] }),
    ] },
];

/* ---------- baca dan tulis halaman ---------- */
const rapi = (t) => (t || '').replace(/\s+/g, ' ').trim();
const semua = (akar, sel) => sel === '' ? [akar] : [...akar.querySelectorAll(sel.startsWith('>') ? ':scope ' + sel : sel)];
const simpulTeks = (el) => [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
const aman = (url) => /^\s*(javascript|vbscript|data:text)/i.test(url) ? '#' : url;
const anakCard = (wadah, sel) => [...wadah.children].filter((el) => el.matches(sel));

function tulisTeks(el, teks) {
    const n = simpulTeks(el);
    if (!n) { if (teks) el.append(teks); return; }
    n.textContent = n.textContent.match(/^\s*/)[0] + teks + n.textContent.match(/\s*$/)[0];
}

/* nilai bawaan dari halaman; dwi(teks) mengubah satu teks menjadi {id, en} */
function baca(akar, f, dwi) {
    if (f.sel === null) return f.awal;
    const el = semua(akar, f.sel)[0];
    if (f.jenis === 'card') return el ? anakCard(el, f.item).map((item) =>
        Object.fromEntries(f.fields.map((x) => [x.k, baca(item, x, dwi)]))) : [];
    if (f.jenis === 'kelas') return !!el && el.classList.contains(f.kelas);
    if (f.jenis === 'baris') return dwiBaris(el ? anakCard(el, 'li').map((li) => dwi(rapi(li.textContent))) : []);
    if (f.jenis === 'galeri') return el ? [...el.querySelectorAll('img')].map(nilaiGambar) : [];
    if (f.jenis === 'gambar') return el ? nilaiGambar(el) : '';
    if (f.jenis === 'atribut' || f.jenis === 'berkas') return el?.getAttribute(f.atr) ?? f.awal ?? '';
    const teks = el ? rapi(simpulTeks(el)?.textContent) : '';
    return f.jenis === 'polos' ? teks : dwi(teks);
}
const dwiBaris = (b) => ({ id: b.map((x) => x.id).join('\n'), en: b.map((x) => x.en).join('\n') });
const nilaiGambar = (el) => el.dataset.url || (el.dataset.gambar ? '@' + el.dataset.gambar : el.getAttribute('src') || '');

function pasangGambar(el, nilai) {
    if (!nilai) { delete el.dataset.url; delete el.dataset.gambar; el.removeAttribute('src'); return; }
    if (nilai.startsWith('@')) { delete el.dataset.url; el.dataset.gambar = nilai.slice(1); return; }
    el.dataset.url = aman(nilai);
    if (el.tagName === 'IMG') el.src = aman(nilai);
}

/* pasang nilai ke halaman; kamus menampung pasangan [Indonesia, English] */
function tulis(akar, f, v, kamus) {
    if (v === undefined || f.sel === null) return;
    const catat = (id, en) => { if (id && en && id !== en) kamus.push([rapi(id), rapi(en)]); };
    if (f.jenis === 'card') return tulisCard(akar, f, v, kamus);
    const els = semua(akar, f.sel);
    els.forEach((el) => {
        if (f.jenis === 'kelas') el.classList.toggle(f.kelas, !!v);
        else if (f.jenis === 'gambar') pasangGambar(el, v);
        else if (f.jenis === 'atribut' || f.jenis === 'berkas') el.setAttribute(f.atr, f.atr === 'href' ? aman(v) : v);
        else if (f.jenis === 'galeri') {
            const contoh = el.querySelector('img') || el.ownerDocument.createElement('img');
            el.replaceChildren(...v.filter(Boolean).map((url, i) => {
                const img = contoh.cloneNode();
                img.removeAttribute('src');
                img.alt = contoh.alt.replace(/\d+$/, i + 1) || 'Foto ' + (i + 1);
                pasangGambar(img, url);
                return img;
            }));
        } else if (f.jenis === 'baris') {
            const en = (v.en || '').split('\n');
            el.replaceChildren(...v.id.split('\n').map((baris, i) => {
                if (!rapi(baris)) return null;
                const li = el.ownerDocument.createElement('li');
                li.textContent = rapi(baris);
                catat(baris, en[i]);
                return li;
            }).filter(Boolean));
        } else if (f.jenis === 'polos') {
            if (el.tagName === 'TITLE') el.textContent = v; else tulisTeks(el, v);
        } else { tulisTeks(el, v.id); catat(v.id, v.en); }
    });
}

function tulisCard(akar, f, daftar, kamus) {
    semua(akar, f.sel).slice(0, 1).forEach((wadah) => {
        const lama = anakCard(wadah, f.item);
        if (!lama.length) return;
        // card dengan elemen terlengkap dipakai sebagai cetakan
        const cetakan = lama.reduce((a, b) => b.querySelectorAll('*').length > a.querySelectorAll('*').length ? b : a).cloneNode(true);
        const tanda = wadah.ownerDocument.createComment('card');
        lama[0].before(tanda);
        lama.forEach((el) => el.remove());
        const tampil = daftar.filter((d) => !d.sembunyi);
        tampil.forEach((d, i) => {
            const item = cetakan.cloneNode(true);
            f.fields.forEach((x) => tulis(item, x, d[x.k], kamus));
            if (f.k === 'edu') rapikanPendidikan(item, i, tampil.length);
            tanda.before(item);
        });
        tanda.remove();
    });
}

function rapikanPendidikan(item, i, total) {
    item.style.zIndex = total - i;
    const detail = item.querySelector('.education__detail');
    const tombol = item.querySelector('.education__more');
    if (!detail || !tombol) return;
    if (!detail.querySelector('li')) { detail.remove(); tombol.remove(); return; }
    detail.id = 'education-detail-' + i;
    tombol.setAttribute('aria-controls', detail.id);
}