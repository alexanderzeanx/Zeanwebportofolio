(() => {
    const $ = (id) => document.getElementById(id);
    const pesan = (t, lama = 5000) => {
        $('pesan').textContent = t;
        clearTimeout(pesan.t);
        if (lama) pesan.t = setTimeout(() => $('pesan').textContent = '', lama);
    };
    let sesi = null, bawaan = {}, data = {}, berubah = false, aktif = 0;

    /* ---------- Supabase ---------- */
    async function auth(jenis, isi) {
        if (SUPABASE_KEY.startsWith('TEMPEL')) throw new Error('Publishable key belum diisi di supabase-config.js.');
        const r = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=${jenis}`, {
            method: 'POST', headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(isi),
        });
        const j = await r.json();
        if (!r.ok) throw new Error(j.msg || j.error_description || j.message || 'Login gagal');
        sesi = j;
    }
    async function api(path, opsi = {}, ulang = true) {
        const r = await fetch(SUPABASE_URL + path, { ...opsi,
            headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + sesi.access_token, ...opsi.headers } });
        if ((r.status === 401 || r.status === 403) && ulang) {
            await auth('refresh_token', { refresh_token: sesi.refresh_token });
            return api(path, opsi, false);
        }
        const j = await r.json().catch(() => null);
        if (!r.ok) throw new Error(j?.message || 'Gagal: ' + r.status);
        return j;
    }
    async function simpan(isi) {
        const baris = await api('/rest/v1/konten?id=eq.1', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
            body: JSON.stringify({ data: isi, diperbarui: new Date().toISOString() }),
        });
        if (!baris?.length) throw new Error('Tidak tersimpan. Pastikan email ini sama dengan email di supabase-setup.sql.');
    }

    /* gambar dikecilkan dulu supaya hemat kuota */
    async function kecilkan(file) {
        if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
        const foto = await createImageBitmap(file);
        const skala = Math.min(1, 1600 / Math.max(foto.width, foto.height));
        const kanvas = document.createElement('canvas');
        kanvas.width = Math.round(foto.width * skala);
        kanvas.height = Math.round(foto.height * skala);
        kanvas.getContext('2d').drawImage(foto, 0, 0, kanvas.width, kanvas.height);
        const hasil = await new Promise((ok) => kanvas.toBlob(ok, 'image/webp', 0.85));
        return hasil && hasil.size < file.size ? hasil : file;
    }
    async function unggah(file) {
        const blob = await kecilkan(file);
        const nama = Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.' + blob.type.split('/')[1].replace('svg+xml', 'svg');
        await api('/storage/v1/object/gambar/' + nama, { method: 'POST', headers: { 'Content-Type': blob.type }, body: blob });
        return `${SUPABASE_URL}/storage/v1/object/public/gambar/${nama}`;
    }

    /* ---------- form ---------- */
    const el = (tag, prop = {}, ...anak) => {
        const e = Object.assign(document.createElement(tag), prop);
        e.append(...anak);
        return e;
    };
    const tandai = () => { berubah = true; };
    const alamat = (v) => v.startsWith('@') ? (GAMBAR[v.slice(1)] ? FOLDER_GAMBAR + GAMBAR[v.slice(1)] : '') : v;

    function pilihFile(terima, selesai) {
        const input = el('input', { type: 'file', accept: terima });
        input.addEventListener('change', async () => {
            if (!input.files[0]) return;
            pesan('Mengunggah...', 0);
            $('simpan').disabled = true;
            try { selesai(await unggah(input.files[0])); tandai(); pesan('Terunggah. Klik Simpan untuk menayangkan.'); }
            catch (e) { pesan(e.message, 8000); }
            $('simpan').disabled = false;
        });
        return input;
    }
    function pratinjau(v, ubah, hapus) {
        const img = el('img', { src: alamat(v), alt: '' });
        const baris = el('div', { className: 'gambar' }, img, pilihFile('image/*', (url) => { img.src = url; ubah(url); }));
        if (hapus) baris.append(el('button', { type: 'button', textContent: 'Hapus foto', onclick: hapus }));
        return baris;
    }
    function ketik(jenis, nilai, ubah, hint) {
        const kotak = el(jenis, { value: nilai ?? '', placeholder: hint || '' });
        kotak.setAttribute('aria-label', hint || 'isi');
        kotak.addEventListener('input', () => { ubah(kotak.value); tandai(); });
        return kotak;
    }

    function field(f, obj) {
        const wadah = el('div', { className: 'field' }, el('b', { textContent: f.label }));
        const gambar = () => {
            wadah.replaceChildren(wadah.firstChild);
            if (f.jenis === 'card') cards(f, obj, wadah);
            else if (f.jenis === 'gambar') wadah.append(pratinjau(obj[f.k], (u) => obj[f.k] = u));
            else if (f.jenis === 'galeri') {
                obj[f.k].forEach((v, i) => wadah.append(pratinjau(v, (u) => obj[f.k][i] = u,
                    () => { obj[f.k].splice(i, 1); tandai(); gambar(); })));
                wadah.append(el('button', { type: 'button', textContent: '+ Tambah foto', onclick: () => { obj[f.k].push(''); tandai(); gambar(); } }));
            } else if (f.jenis === 'kelas') {
                const cek = el('input', { type: 'checkbox', checked: obj[f.k], onchange: () => { obj[f.k] = cek.checked; tandai(); } });
                wadah.append(cek);
            } else if (f.jenis === 'berkas') {
                const teks = ketik('input', obj[f.k], (v) => obj[f.k] = v, 'Alamat file');
                wadah.append(teks, pilihFile('application/pdf', (u) => { teks.value = obj[f.k] = u; }));
            } else if (f.jenis === 'atribut' || f.jenis === 'polos') {
                const k = ketik('input', obj[f.k], (v) => obj[f.k] = v, f.label);
                if (f.angka) { k.type = 'number'; k.min = 1; }
                wadah.append(k);
            } else {
                const tag = f.jenis === 'teks' ? 'input' : 'textarea';
                wadah.append(el('div', { className: 'dua' },
                    ketik(tag, obj[f.k].id, (v) => obj[f.k].id = v, 'Indonesia'),
                    ketik(tag, obj[f.k].en, (v) => obj[f.k].en = v, 'English')));
            }
        };
        gambar();
        return wadah;
    }

    function kosong(f) {
        if (f.jenis === 'card' || f.jenis === 'galeri') return [];
        if (f.jenis === 'teks' || f.jenis === 'panjang' || f.jenis === 'baris') return { id: '', en: '' };
        return f.jenis === 'kelas' ? false : '';
    }

    function cards(f, obj, wadah) {
        const daftar = obj[f.k];
        const segarkan = () => { wadah.replaceChildren(wadah.firstChild); cards(f, obj, wadah); };
        const aksi = (teks, jalan, mati) => el('button', { type: 'button', textContent: teks, disabled: mati,
            onclick: () => { jalan(); tandai(); segarkan(); } });
        const tukar = (i, j) => [daftar[i], daftar[j]] = [daftar[j], daftar[i]];
        const tampil = daftar.filter((d) => !d.sembunyi).length;
        daftar.forEach((d, i) => {
            const satu = f.fields[0].k;
            const judul = d.title || d.judul?.id || d.judul || d.nama?.id || d.nama || d.tempat?.id || d.label?.id || d[satu]?.id || '';
            const terakhir = !f.boleh0 && tampil <= 1 && !d.sembunyi;
            const cek = el('input', { type: 'checkbox', checked: !d.sembunyi, disabled: terakhir,
                onchange: () => { d.sembunyi = !cek.checked; tandai(); segarkan(); } });
            const kartu = el('details', { open: d.buka },
                el('summary', { textContent: `${i + 1}. ${typeof judul === 'string' ? judul : ''}${d.sembunyi ? ' (disembunyikan)' : ''}` }),
                el('div', { className: 'aksi' }, el('label', {}, cek, ' Tampilkan'),
                    aksi('↑ Naik', () => tukar(i, i - 1), i === 0),
                    aksi('↓ Turun', () => tukar(i, i + 1), i === daftar.length - 1),
                    aksi('Duplikat', () => daftar.splice(i + 1, 0, structuredClone(d)), false),
                    aksi('Hapus', () => { if (confirm('Hapus card ini?')) daftar.splice(i, 1); }, terakhir)),
                ...f.fields.map((x) => { d[x.k] ??= kosong(x); return field(x, d); }));
            // status buka/tutup diingat tanpa ikut tersimpan
            Object.defineProperty(d, 'buka', { value: d.buka, writable: true, configurable: true, enumerable: false });
            kartu.addEventListener('toggle', () => d.buka = kartu.open);
            wadah.append(kartu);
        });
        wadah.append(aksi('+ Tambah card', () => daftar.push(Object.fromEntries(f.fields.map((x) => [x.k, kosong(x)]))), false));
    }

    /* ---------- menu samping ---------- */
    function buka(i) {
        aktif = i;
        [...$('form').children].forEach((p, n) => p.hidden = n !== i);
        [...$('menu').children].forEach((t, n) => t.ariaCurrent = n === i ? 'page' : null);
        $('judul').textContent = SKEMA[i].judul;
        scrollTo(0, 0);
    }

    /* ---------- muat, simpan ---------- */
    async function muat() {
        const html = await (await fetch('index.html', { cache: 'no-store' })).text();
        const halaman = new DOMParser().parseFromString(html, 'text/html');
        const kamus = new Map();
        KAMUS.forEach(([id, en]) => { kamus.set(id, { id, en }); kamus.set(en, { id, en }); });
        const dwi = (t) => ({ ...(kamus.get(t) || { id: t, en: t }) });
        const tersimpan = (await api('/rest/v1/konten?id=eq.1&select=data'))[0]?.data || {};
        bawaan = {}; data = {};
        SKEMA.forEach((g) => g.isi.forEach((f) => {
            bawaan[f.k] = baca(halaman, f, dwi);
            data[f.k] = structuredClone(tersimpan[f.k] ?? bawaan[f.k]);
        }));
        $('form').replaceChildren(...SKEMA.map((g) => el('section', { className: 'panel' },
            ...g.isi.map((f) => field(f, data)))));
        $('menu').replaceChildren(...SKEMA.map((g, i) => el('button', { type: 'button', textContent: g.judul, onclick: () => buka(i) })));
        buka(aktif);
        berubah = false;
    }

    $('masuk').addEventListener('submit', async (e) => {
        e.preventDefault();
        const tombol = e.target.querySelector('button');
        tombol.disabled = true;
        try {
            await auth('password', Object.fromEntries(new FormData(e.target)));
            await muat();
            e.target.reset();
            e.target.hidden = true;
            $('editor').hidden = false;
            pesan('');
        } catch (err) { pesan(err.message, 8000); }
        tombol.disabled = false;
    });

    $('simpan').addEventListener('click', async () => {
        $('simpan').disabled = true;
        // hanya yang berbeda dari bawaan yang disimpan
        const beda = Object.fromEntries(Object.entries(data).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(bawaan[k])));
        try { await simpan(beda); berubah = false; pesan('Tersimpan. Refresh website untuk melihat hasilnya.'); }
        catch (e) { pesan(e.message, 8000); }
        $('simpan').disabled = false;
    });
    $('bawaan').addEventListener('click', async () => {
        if (!confirm('Semua editan dihapus dan website kembali ke isi index.html. Lanjutkan?')) return;
        try { await simpan({}); await muat(); pesan('Sudah kembali ke bawaan.'); }
        catch (e) { pesan(e.message, 8000); }
    });
    $('keluar').addEventListener('click', () => location.reload());
    addEventListener('beforeunload', (e) => { if (berubah) e.preventDefault(); });
})();

const lihat = document.getElementById('lihat');
const aturLihat = () => { lihat.form.elements.password.type = lihat.checked ? 'text' : 'password'; };
lihat.addEventListener('change', aturLihat);
lihat.form.addEventListener('reset', () => setTimeout(aturLihat));