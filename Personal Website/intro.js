// INTRO HERO & NAVBAR: navbar turun dari atas, lalu teks navbar dan hero diketik bersamaan
(() => {
    // Atur kecepatan di sini (milidetik). Angka lebih besar = lebih lambat.
    const ATUR = {
        durasiTurun: 1800,   // navbar turun dari atas
        menu: 55,            // jeda per huruf: logo & menu
        judul: 70,           // jeda per huruf: "Hi, it's Alexander Zean"
        label: 60,           // jeda per huruf: "Berkarir di bidang"
        deskripsi: 25,       // jeda per huruf: deskripsi
        tombol: 60           // jeda per huruf: tombol CV
    };

    const navbar = document.querySelector('#nav .nav__inner');
    const hero = document.querySelector('#hero');
    if (!navbar || !hero || !navbar.animate) {
        console.warn('intro: navbar atau hero tidak ditemukan');
        return;
    }

    // KUNCI SCROLL: layar tetap di hero sampai intro selesai
    const akar = document.documentElement;
    const keAtas = () => {
        if (window.scrollY) window.scrollTo({ top: 0, behavior: 'instant' });
    };
    const tahanSentuh = (e) => e.preventDefault();
    const tahanLink = (e) => {
        if (!e.target.closest('a[href^="#"]')) return;
        e.preventDefault();
        e.stopImmediatePropagation();
    };

    function kunciLayar() {
        history.scrollRestoration = 'manual'; // jangan kembali ke posisi lama saat refresh
        keAtas();
        akar.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        window.addEventListener('scroll', keAtas, { passive: true });
        window.addEventListener('touchmove', tahanSentuh, { passive: false });
        window.addEventListener('click', tahanLink, true);
    }

    function bukaKunci() {
        akar.style.overflow = '';
        akar.style.scrollbarGutter = '';
        document.body.style.overflow = '';
        window.removeEventListener('scroll', keAtas);
        window.removeEventListener('touchmove', tahanSentuh);
        window.removeEventListener('click', tahanLink, true);
    }

    // Menggantikan animasi masuk lama (slide / reveal) di navbar dan hero
    const gaya = document.createElement('style');
    gaya.textContent = `
        #hero .hero__title,
        #hero .hero__subtitle,
        #hero .hero__description { opacity: 1; animation: none; }
        #hero .hero__button { animation: none; opacity: 0; transition: color .4s ease, opacity .5s ease; }
        #hero .hero__button.tampil { opacity: 1; }
        #nav .nav__lang { opacity: 0; transition: opacity .5s ease, border-color .3s ease; }
        #nav .nav__lang.tampil { opacity: 1; }
        #nav .nav__lang span.huruf { padding: 0; }
        #nav .nav__theme { opacity: 0; transition: opacity .5s ease, border-color .3s ease; }
        #nav .nav__theme.tampil { opacity: 1; }
        #hero.tunggu-subtitle .hero__subtitle-text::before { animation: none; }
        .huruf { opacity: 0; }
        .huruf.muncul { opacity: 1; }
        span.huruf.kursor { box-shadow: 2px 0 0 currentColor; }
    `;
    document.head.appendChild(gaya);

    const menu = navbar.querySelector('.nav__menu');
    const tombolCV = hero.querySelector('.hero__button');

    const jeda = (ms) => new Promise((selesai) => setTimeout(selesai, ms));

    // Bungkus tiap huruf dengan <span> tersembunyi. Posisi teks tidak bergeser.
    function pecah(el) {
        const isiAsli = el.innerHTML;
        const huruf = [];

        (function jelajah(node) {
            [...node.childNodes].forEach((anak) => {
                if (anak.nodeType === Node.TEXT_NODE) {
                    const wadah = document.createDocumentFragment();
                    for (const karakter of anak.textContent) {
                        if (/\s/.test(karakter)) { wadah.append(karakter); continue; }
                        const span = document.createElement('span');
                        span.className = 'huruf';
                        span.textContent = karakter;
                        wadah.append(span);
                        huruf.push(span);
                    }
                    anak.replaceWith(wadah);
                } else if (anak.nodeName === 'I') { // ikon muncul sebagai satu "huruf"
                    anak.classList.add('huruf');
                    huruf.push(anak);
                } else if (anak.nodeType === Node.ELEMENT_NODE) {
                    jelajah(anak);
                }
            });
        })(el);

        return { el, huruf, isiAsli };
    }

    async function ketik({ el, huruf, isiAsli }, kecepatan) {
        for (const h of huruf) {
            h.classList.add('muncul', 'kursor');
            await jeda(kecepatan);
            h.classList.remove('kursor');
        }
        el.innerHTML = isiAsli; // kembalikan HTML seperti semula
    }

    // Sembunyikan semuanya dulu
    kunciLayar();
    navbar.style.visibility = 'hidden';
    hero.classList.add('tunggu-subtitle');

    const logo = pecah(navbar.querySelector('.nav__logo'));
    const links = [...menu.querySelectorAll('.nav__link')].map(pecah);
    const judul = pecah(hero.querySelector('.hero__title'));
    const label = pecah(hero.querySelector('.hero__subtitle-label'));
    const deskripsi = pecah(hero.querySelector('.hero__description span'));
    const labelCV = pecah(tombolCV);
    const tombolBahasa = navbar.querySelector('.nav__lang');
    const labelBahasa = tombolBahasa && pecah(tombolBahasa);

    async function ketikBahasa() {
        if (!labelBahasa) return;
        tombolBahasa.classList.add('tampil');
        await ketik(labelBahasa, ATUR.menu);
        navbar.querySelector('.nav__theme')?.classList.add('tampil');
    }

    let menuSudahDiketik = false;
    async function ketikMenu() {
        if (menuSudahDiketik) return;
        menuSudahDiketik = true;
        for (const link of links) await ketik(link, ATUR.menu);
        await ketikBahasa(); // tombol bahasa bagian terakhir dari menu
    }

    async function mulai() {
        // sisakan tempat scrollbar supaya layout tidak bergeser saat kunci dibuka
        akar.style.scrollbarGutter = 'stable';

        // 1. Navbar turun perlahan dari atas
        navbar.style.visibility = '';
        await navbar.animate(
            [
                { transform: 'translateY(-150%)', opacity: 0 },
                { transform: 'translateY(0)', opacity: 1 }
            ],
            { duration: ATUR.durasiTurun, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        ).finished;

        // 2. Teks navbar dan teks hero diketik bersamaan
        async function ketikNavbar() {
            await ketik(logo, ATUR.menu);

            const layarHP = matchMedia('(max-width: 900px)');
            if (layarHP.matches) {
                // di HP menu tersembunyi, jadi diketik saat hamburger pertama kali dibuka
                navbar.querySelector('.nav__toggle').addEventListener('click', ketikMenu, { once: true });
                layarHP.addEventListener('change', ketikMenu, { once: true });
            } else {
                await ketikMenu();
            }
        }

        // judul dulu, lalu "Berkarir di bidang", baru ACCOUNTING / FINANCE mulai
        async function ketikJudul() {
            await ketik(judul, ATUR.judul);
            await ketik(label, ATUR.label);
            hero.classList.remove('tunggu-subtitle');
        }

        tombolCV.classList.add('tampil');

        // tunggu semua ketikan selesai
        await Promise.all([
            ketikNavbar(),
            ketikJudul(),
            ketik(deskripsi, ATUR.deskripsi),
            ketik(labelCV, ATUR.tombol)
        ]);
    }

    // Tunggu sampai preloader benar-benar hilang
    function preloaderHilang() {
        const p = document.querySelector('#preloader');
        if (!p || !p.getClientRects().length) return true;
        const g = getComputedStyle(p);
        return g.visibility === 'hidden' || Number(g.opacity) < 0.1 ||
               p.getBoundingClientRect().bottom <= 10;
    }

    function tunggu() {
        if (preloaderHilang()) mulai().finally(bukaKunci); // tetap terbuka walau ada error
        else requestAnimationFrame(tunggu);
    }

    tunggu();
})();