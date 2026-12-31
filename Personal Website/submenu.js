/* Submenu navbar: sorot menu untuk memilih bagian di dalam section. */
(() => {
    const SUBMENU = {
        '#about':     [['About Self', '#about'], ['My Skill', '#skills']],
        '#education': [['My Education', '#education'], ['My Certificate', '#certificate-slider']],
    };

    Object.entries(SUBMENU).forEach(([induk, pilihan]) => {
        const link = document.querySelector(`#nav-menu .nav__link[href="${induk}"]`);
        if (!link) return;
        const kotak = document.createElement('div');
        kotak.className = 'nav__submenu';

        pilihan.forEach(([nama, tujuan]) => {
            const a = document.createElement('a');
            a.className = 'nav__sublink';
            a.href = tujuan;
            a.textContent = nama;
            a.addEventListener('click', (e) => {
                const target = document.querySelector(tujuan);
                if (!target) return;
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                a.blur(); // tutup submenu
            });
            kotak.append(a);
        });

        link.parentElement.classList.add('nav__punya-sub');
        link.parentElement.append(kotak);

        // ukur jarak menu ke tepi bawah navbar agar latarnya menyambung pas
        const item = link.parentElement;
        const ukur = () => {
            const bar = item.closest('.nav__inner').getBoundingClientRect();
            item.style.setProperty('--jarak', bar.bottom - item.getBoundingClientRect().bottom + 'px');
        };
        item.addEventListener('mouseenter', ukur);
        item.addEventListener('focusin', ukur);
    });
})();