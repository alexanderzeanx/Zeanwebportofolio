/* ==========================================================================
   WARNA KATA DI SECTION ABOUT
   teks   : kata atau kalimat pendek yang ingin diberi warna
   warna  : warna di tema terang
   gelap  : warna di tema gelap (boleh dihapus, nanti sama dengan "warna")
   Tambah baris baru untuk menambah kata. Huruf besar/kecil tidak berpengaruh.
   Untuk versi bahasa Inggris, buat juga baris untuk kata Inggrisnya.
   ========================================================================== */
const SOROT = {
    headline: [
        { teks: 'Teliti',             warna: '#220774', gelap: '#ac9cff' },
    ],
    deskripsi: [
        { teks: 'pelaporan keuangan',  warna: '#7c5ce0', gelap: '#ac9cff' },
        { teks: 'pencatatan transaksi', warna: '#7c5ce0', gelap: '#ac9cff' },
        { teks: 'analisis data',       warna: '#7c5ce0', gelap: '#ac9cff' },
    ],
};

(() => {
    if (!window.Highlight || !CSS.highlights) return;   // browser lama: teks tampil biasa

    const aman = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    const daftar = [];
    const gaya = document.createElement('style');

    [['.about__headline', SOROT.headline], ['#about .about__text', SOROT.deskripsi]].forEach(([selector, isi]) => {
        isi.filter((item) => item.teks.trim()).forEach(({ teks, warna, gelap }) => {
            const nama = 'sorot-' + daftar.length;
            const pola = new RegExp(`(?<![\\p{L}\\p{N}])${aman(teks.trim())}(?![\\p{L}\\p{N}])`, 'giu');
            daftar.push({ nama, selector, pola });
            gaya.textContent += `::highlight(${nama}) { color: ${warna}; }\n`
                + `html[data-tema="gelap"] ::highlight(${nama}) { color: ${gelap || warna}; }\n`;
        });
    });
    document.head.appendChild(gaya);

    function sorot() {
        daftar.forEach(({ nama, selector, pola }) => {
            const rentang = [];
            document.querySelectorAll(selector).forEach((el) => {
                const jalan = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                let node;
                while ((node = jalan.nextNode())) {
                    for (const cocok of node.data.matchAll(pola)) {
                        const r = new Range();
                        r.setStart(node, cocok.index);
                        r.setEnd(node, cocok.index + cocok[0].length);
                        rentang.push(r);
                    }
                }
            });
            CSS.highlights.set(nama, new Highlight(...rentang));
        });
    }

    sorot();
    // ulangi kalau teks berubah, misalnya saat ganti bahasa
    const about = document.getElementById('about');
    if (about) new MutationObserver(sorot).observe(about, { childList: true, characterData: true, subtree: true });
})();