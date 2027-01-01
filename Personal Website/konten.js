/* Layar pilihan Tamu / Owner, lalu memuat isi dari Supabase,
   memasangnya ke halaman, baru menjalankan script website. */
(() => {
    const SCRIPT = ['gambar.js', 'mainscript.js', 'sorot.js', 'bahasa.js', 'lanyard-config.js',
        'lanyard.js', 'intro.js', 'revealsection.js', 'submenu.js'];
    const akar = document.documentElement;

    async function ambil() {
        if (!SUPABASE_KEY.startsWith('sb_') && !SUPABASE_KEY.startsWith('ey')) return {};
        try {
            const r = await fetch(`${SUPABASE_URL}/rest/v1/konten?id=eq.1&select=data`,
                { headers: { apikey: SUPABASE_KEY }, cache: 'no-store', signal: AbortSignal.timeout(4000) });
            if (!r.ok) throw new Error(r.status);
            return (await r.json())[0]?.data || {};
        } catch (e) {
            console.warn('Isi dari Supabase gagal dimuat, memakai isi bawaan.', e);
            return {};
        }
    }

    function gayaKata(a, b) {
        if (!a && !b) return;
        a = a || SKEMA[1].isi.find((f) => f.k === 'kata1').awal;
        b = b || SKEMA[1].isi.find((f) => f.k === 'kata2').awal;
        const gaya = document.createElement('style');
        gaya.textContent = ['id', 'en'].map((l) => {
            const satu = a[l] || a.id, dua = b[l] || b.id, n = satu.length || 1, m = dua.length || 1;
            const pilih = (l === 'id' ? 'html[lang="id"] ' : '') + '.hero__subtitle-text::before';
            return `@keyframes ketik-${l}{0%{width:0}2%{width:0;animation-timing-function:steps(${n})}20%{width:${n}ch}`
                + `38%{width:${n}ch;animation-timing-function:steps(${n})}56%{width:0}58%{width:0;animation-timing-function:steps(${m})}`
                + `70.6%{width:${m}ch}86%{width:${m}ch;animation-timing-function:steps(${m})}98.6%,100%{width:0}}`
                + `@keyframes kata-${l}{0%,56.9%{content:${JSON.stringify(satu)}}57%,100%{content:${JSON.stringify(dua)}}}`
                + `${pilih}{content:${JSON.stringify(satu)};animation-name:ketik-${l},kata-${l},hero-subtitle-blink}`;
        }).join('');
        document.head.appendChild(gaya);
    }

    function pasang(data) {
        const kamus = [];
        SKEMA.forEach((g) => g.isi.forEach((f) => tulis(document, f, data[f.k], kamus)));
        window.KAMUS_TAMBAHAN = kamus;
        window.KONTEN = data;
        gayaKata(data.kata1, data.kata2);
    }

    async function mulai(isi) {
        pasang(await isi);
        akar.classList.remove('menunggu');
        SCRIPT.forEach((src) => {
            const s = document.createElement('script');
            s.src = src;
            s.async = false; // jalankan sesuai urutan
            document.body.appendChild(s);
        });
    }

    const isi = ambil();
    let tamu = new URLSearchParams(location.search).has('tamu');
    try { tamu = tamu || sessionStorage.getItem('peran') === 'tamu'; } catch (e) {}
    const gerbang = document.getElementById('gerbang');
    if (tamu) { gerbang.remove(); mulai(isi); return; }

    gerbang.hidden = false;

    // lingkaran warna melebar dari tombol yang diklik
    const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let sibuk = false;
    async function sapu(tombol, e) {
        const kotak = tombol.getBoundingClientRect();
        const x = e.clientX || kotak.left + kotak.width / 2, y = e.clientY || kotak.top + kotak.height / 2;
        const lapis = document.createElement('span');
        lapis.className = 'gerbang__sapu gerbang__sapu--' + tombol.dataset.peran;
        gerbang.appendChild(lapis);
        await lapis.animate([{ clipPath: `circle(0 at ${x}px ${y}px)` }, { clipPath: `circle(150vmax at ${x}px ${y}px)` }],
            { duration: diam ? 0 : 650, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }).finished;
    }

    gerbang.querySelectorAll('[data-peran]').forEach((tombol) => tombol.addEventListener('click', async (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return; // buka di tab baru seperti biasa
        e.preventDefault();
        if (sibuk) return;
        sibuk = true;
        await sapu(tombol, e);
        if (tombol.dataset.peran === 'owner') { location.href = tombol.href; return; }
        try { sessionStorage.setItem('peran', 'tamu'); } catch (err) {}
        await mulai(isi);
        await gerbang.animate([{ opacity: 1 }, { opacity: 0 }], { duration: diam ? 0 : 500, fill: 'forwards' }).finished;
        gerbang.remove();
    }));
    // kembali lewat tombol Back: bersihkan lapisan animasi
    addEventListener('pageshow', (e) => {
        if (!e.persisted) return;
        sibuk = false;
        gerbang.querySelectorAll('.gerbang__sapu').forEach((l) => l.remove());
    });
})();