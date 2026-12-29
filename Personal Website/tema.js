/* Tema terang / gelap. Dimuat di <head> tanpa defer supaya tidak berkedip. */
(() => {
    const akar = document.documentElement;
    try { if (localStorage.getItem('tema') === 'gelap') akar.dataset.tema = 'gelap'; } catch (e) {}

    // pudar halus antara tampilan lama dan baru (langsung berganti jika tidak didukung)
    window.denganTransisi = (ubah) => {
        const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!document.startViewTransition || diam) { ubah(); return null; }
        return document.startViewTransition(ubah);
    };

    let urutan = 0;   // supaya klik beruntun tidak saling mengganggu

    document.addEventListener('click', (e) => {
        const tombol = e.target.closest('.nav__theme');
        if (!tombol) return;
        const tema = akar.dataset.tema === 'gelap' ? 'terang' : 'gelap';

        // titik awal lingkaran = tengah tombol, jari-jari = sampai sudut terjauh
        const kotak = tombol.getBoundingClientRect();
        const x = kotak.left + kotak.width / 2;
        const y = kotak.top + kotak.height / 2;
        const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        akar.style.setProperty('--tema-x', x + 'px');
        akar.style.setProperty('--tema-y', y + 'px');
        akar.style.setProperty('--tema-r', r + 'px');

        const nomor = ++urutan;
        akar.classList.add('ganti-tema');
        const transisi = window.denganTransisi(() => { akar.dataset.tema = tema; });
        const selesai = () => { if (nomor === urutan) akar.classList.remove('ganti-tema'); };
        if (transisi) transisi.finished.finally(selesai);
        else selesai();
        try { localStorage.setItem('tema', tema); } catch (err) {}
    });
})();