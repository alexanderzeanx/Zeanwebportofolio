/* Tema terang / gelap. Dimuat di <head> tanpa defer supaya tidak berkedip. */
(() => {
    const akar = document.documentElement;
    try { if (localStorage.getItem('tema') === 'gelap') akar.dataset.tema = 'gelap'; } catch (e) {}

    // pudar halus antara tampilan lama dan baru (langsung berganti jika tidak didukung)
    window.denganTransisi = (ubah) => {
        const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!document.startViewTransition || diam) return ubah();
        document.startViewTransition(ubah);
    };

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav__theme')) return;
        const tema = akar.dataset.tema === 'gelap' ? 'terang' : 'gelap';
        window.denganTransisi(() => { akar.dataset.tema = tema; });
        try { localStorage.setItem('tema', tema); } catch (err) {}
    });
})();