// Navbar terbelah 2: logo masuk dari kiri, menu dari kanan
(() => {
    const nav = document.querySelector('#nav');
    const asli = nav && nav.querySelector('.nav__inner');
    if (!asli || !asli.animate) {
        console.warn('navbar-jatuh: #nav .nav__inner tidak ditemukan');
        return;
    }
    asli.style.visibility = 'hidden';

    async function jatuhkan() {
        const kotak = asli.getBoundingClientRect();
        const potongan = [];
        const animasi = [];

        // Titik belah: di tengah jarak antara logo dan menu (atau tombol hamburger)
        const logo = asli.querySelector('.nav__logo').getBoundingClientRect();
        const tombol = asli.querySelector('.nav__toggle');
        const sisiKanan = tombol && tombol.offsetWidth ? tombol : asli.querySelector('.nav__menu');
        const belah = (logo.right + sisiKanan.getBoundingClientRect().left) / 2 - kotak.left;

        const bagian = [
            { // logo, dari kiri
                potong: `inset(0 ${kotak.width - belah - 0.5}px 0 0)`,
                mulai: -(kotak.left + belah + 20)
            },
            { // menu, dari kanan
                potong: `inset(0 0 0 ${belah}px)`,
                mulai: innerWidth - kotak.left - belah + 20
            }
        ];

        for (const { potong, mulai } of bagian) {
            const p = asli.cloneNode(true);
            p.classList.add('nav-potongan');
            p.setAttribute('aria-hidden', 'true');
            p.inert = true;
            p.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));

            Object.assign(p.style, {
                visibility: 'visible',
                left: kotak.left + 'px',
                top: kotak.top + 'px',
                width: kotak.width + 'px',
                height: kotak.height + 'px',
                clipPath: potong
            });
            nav.appendChild(p);
            potongan.push(p);

            animasi.push(p.animate([
                { transform: `translateX(${mulai}px)`, opacity: 0 },
                { transform: 'translateX(0)', opacity: 1 }
            ], {
                duration: 2200,
                easing: 'cubic-bezier(0.4, 0.03, 0.27, 0.33)', // pelan di awal, pelan saat menyatu
                fill: 'both'
            }));
        }

        await Promise.all(animasi.map(a => a.finished));
        asli.style.visibility = '';
        potongan.forEach(p => p.remove());
    }

    // Tunggu sampai preloader benar-benar hilang, apa pun cara menyembunyikannya
    function preloaderHilang() {
        const p = document.querySelector('#preloader');
        if (!p || !p.getClientRects().length) return true;
        const gaya = getComputedStyle(p);
        const kotak = p.getBoundingClientRect();
        return gaya.visibility === 'hidden' || Number(gaya.opacity) < 0.1 ||
               kotak.bottom <= 10 || kotak.right <= 0 || kotak.left >= innerWidth;
    }

    function tunggu() {
        if (preloaderHilang()) jatuhkan();
        else requestAnimationFrame(tunggu);
    }

    tunggu();
})();
