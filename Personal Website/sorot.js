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
        { teks: 'Teliti',             warna: '#9448BC', gelap: '#90FCF9' },
    ],
    deskripsi: [
        { teks: 'pelaporan keuangan',  warna: '#9448BC', gelap: '#90FCF9' },
        { teks: 'pencatatan transaksi', warna: '#9448BC', gelap: '#90FCF9' },
        { teks: 'analisis data',       warna: '#9448BC', gelap: '#90FCF9' },
    ],
};

(() => {
    const aman = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    const daftar = [];
    const gaya = document.createElement('style');

    [['.about__headline', SOROT.headline], ['#about .about__text', SOROT.deskripsi]].forEach(([selector, isi]) => {
        isi.filter((item) => item.teks.trim()).forEach(({ teks, warna, gelap }) => {
            const nama = 'sorot-' + daftar.length;
            const pola = new RegExp(`(?<![\\p{L}\\p{N}])${aman(teks.trim())}(?![\\p{L}\\p{N}])`, 'iu');
            daftar.push({ nama, selector, pola });
            gaya.textContent += `#about strong.${nama} { font-weight: 700; color: ${warna}; }\n`
                + `html[data-tema="gelap"] #about strong.${nama} { color: ${gelap || warna}; }\n`;
        });
    });
    document.head.appendChild(gaya);

    // bungkus setiap kata yang cocok dengan <strong>
    function sorot() {
        daftar.forEach(({ nama, selector, pola }) => {
            document.querySelectorAll(selector).forEach((el) => {
                const jalan = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                const semua = [];
                while (jalan.nextNode()) semua.push(jalan.currentNode);

                semua.forEach((node) => {
                    if (node.parentElement.closest('strong[class^="sorot-"]')) return;   // sudah ditebalkan
                    let cocok;
                    while ((cocok = node.data.match(pola))) {
                        const kata = node.splitText(cocok.index);
                        node = kata.splitText(cocok[0].length);
                        const tebal = document.createElement('strong');
                        tebal.className = nama;
                        kata.replaceWith(tebal);
                        tebal.appendChild(kata);
                    }
                });
            });
        });
    }

    sorot();
    // ulangi kalau teks berubah, misalnya saat ganti bahasa
    const about = document.getElementById('about');
    if (about) new MutationObserver(sorot).observe(about, { childList: true, characterData: true, subtree: true });
})();