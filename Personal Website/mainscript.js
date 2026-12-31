window.scrollTo({top:0, left:0, behavior:'instant'})
history.scrollRestoration = 'manual'

/* ---- Preloader: isi teks + lingkaran, teks bersembunyi, lingkaran keluar, layar jadi terang ---- */
const preloaderEl = document.getElementById('preloader');

// Konten (gelap di belakang preloader) dan lanyard dimuat setelah 2 frame,
// supaya animasi preloader sudah berjalan sebelum browser sibuk memuat halaman.
requestAnimationFrame(() => requestAnimationFrame(() => {
    document.body.classList.add('content-ready');
}));

if (preloaderEl) {
    const cepat = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1;
    const gerak = (el, frame, ms) => el.animate(frame, {
        duration: ms * cepat,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
        fill: 'forwards',
    }).finished;
    const ring = preloaderEl.querySelector('.preloader__ring');
    const teks = preloaderEl.querySelector('.preloader__teks');

    (async () => {
        // pengisian teks dan lingkaran dijalankan CSS (mulai sejak halaman tampil); di sini hanya ditunggu
        await Promise.all(preloaderEl.getAnimations({ subtree: true }).map((a) => a.finished));
        await gerak(teks, [{ transform: 'translateX(0)' }, { transform: 'translateX(calc(-100% - 2.1em))' }], 800);
        teks.style.visibility = 'hidden';
        const keKiri = ring.getBoundingClientRect().right + 20;
        await gerak(ring, [{ transform: 'translateX(0)' }, { transform: `translateX(${-keKiri}px)` }], 800);
        await gerak(preloaderEl, [{ opacity: 1 }, { opacity: 0 }], 600);
        preloaderEl.remove();
    })();
}

// if (preloaderEl && sessionStorage.getItem('preloaderShown') === 'true') {
//     // Sudah pernah tampil di sesi ini -> lewati preloader sepenuhnya
//     preloaderClosed = true;
//     preloaderEl.style.display = 'none';
//     document.body.classList.add('content-ready');
// } else if (preloaderEl) {
//     // Pertama kali di sesi ini -> catat supaya tidak diputar ulang
//     sessionStorage.setItem('preloaderShown', 'true');
// }


/* ==========================================================================
   ADDED: PERFORMANCE ADDITIONS
   (kode asli di atas tidak diubah, ini murni tambahan)
   ========================================================================== */

// decoding="async" di ketiga foto supaya proses decode gambar tidak
// menghambat main thread saat halaman pertama kali render
document.querySelectorAll('.hero__avatar, .about__photo-img, .about__banner-image').forEach((img) => {
    img.setAttribute('decoding', 'async');
});

// Foto di section About ada di bawah layar (below the fold), jadi baru
// di-load saat mendekati viewport -> initial load halaman lebih ringan
document.querySelectorAll('.about__photo-img, .about__banner-image').forEach((img) => {
    img.setAttribute('loading', 'lazy');
});

/* ==========================================================================
   NAVBAR FOCUS / ACTIVE SECTION (scrollspy)
   Menandai menu navbar yang sesuai dengan section yang sedang terlihat
   di layar, tanpa perlu hover.
   ========================================================================== */

const navLinks = Array.from(document.querySelectorAll('.nav__link'))
    .filter((a) => a.getAttribute('href') && a.getAttribute('href').startsWith('#'));

const navSections = navLinks
    .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean);

function setActiveNav(id) {
    navLinks.forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
    });
}

if (navSections.length) {
    // Supaya tidak ada menu yang "active" saat halaman baru dibuka,
    // observer baru mulai menandai setelah user benar-benar scroll.
    let hasScrolled = false;
    window.addEventListener('scroll', () => { hasScrolled = true; }, { once: true, passive: true });

    const navObserver = new IntersectionObserver(
        (entries) => {
            if (!hasScrolled) return;
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveNav(entry.target.id);
                }
            });
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    navSections.forEach((section) => navObserver.observe(section));
}

// Feedback instan saat link diklik, biar tidak nunggu observer
navLinks.forEach((a) => {
    a.addEventListener('click', () => setActiveNav(a.getAttribute('href').slice(1)));
});

/* ==========================================================================
   EDUCATION SECTION - klik kartu untuk menampilkan detail
   Klik kartu yang sama sekali lagi untuk menutup.
   ========================================================================== */

const eduCards = document.querySelectorAll('.education__card:has(.education__more)'); // hanya kartu yang punya detail

function setEduCard(target, open) {
    eduCards.forEach((card) => {
        const expanded = open && card === target;
        const button = card.querySelector('.education__more');
        card.classList.toggle('is-expanded', expanded);
        button.setAttribute('aria-expanded', String(expanded));
        button.textContent = expanded ? 'Tutup Detail' : 'Lebih Detail';
    });
}

// klik di mana saja pada kartu (termasuk tombolnya) membuka / menutup detail
eduCards.forEach((card) => {
    card.addEventListener('click', () => setEduCard(card, !card.classList.contains('is-expanded')));
});

/* ---- Education: garis terisi mengikuti scroll ----
   Mulai saat card pertama terlihat penuh; card berikutnya muncul saat garis menyentuh poinnya. */
(() => {
    const timeline = document.querySelector('.education__timeline');
    if (!timeline) return;
    const items = [...timeline.children];
    const diam = matchMedia('(prefers-reduced-motion: reduce)');

    function isi() {
        // offsetTop tidak terpengaruh animasi card
        const poin = items.map((li, i) => li.offsetTop + (li.offsetHeight - (i < items.length - 1 ? parseFloat(getComputedStyle(li).paddingBottom) : 0)) / 2);
        const kartu = items[0].querySelector('.education__card');
        if (!kartu.offsetHeight) return; // konten belum ditampilkan
        const lewat = diam.matches ? Infinity : innerHeight - (items[0].getBoundingClientRect().top + kartu.offsetTop + kartu.offsetHeight);
        items.forEach((li, i) => {
            const panjang = i < items.length - 1 ? poin[i + 1] - poin[i] : 0;
            li.style.setProperty('--panjang', panjang + 'px');
            li.style.setProperty('--isi', Math.max(0, Math.min(panjang, lewat - (poin[i] - poin[0]))) + 'px');
            li.classList.toggle('is-aktif', lewat >= poin[i] - poin[0]);
        });
    }

    addEventListener('scroll', isi, { passive: true });
    addEventListener('resize', isi);
    new ResizeObserver(isi).observe(timeline); // konten tampil, detail dibuka
})();

/* ==========================================================================
   SERTIFIKAT
   - Tumpukan kartu: sertifikat aktif ada paling depan
   - Kartu info    : deskripsi sertifikat yang sedang dipilih
   - Slider        : tombol panah, thumbnail, tombol keyboard <- ->, geser di HP
   Data diambil dari <li> di dalam #certificate-data (lihat Index.html).
   ========================================================================== */

const certRoot = document.getElementById('certificate-slider');

/* ---- PENGATURAN TUMPUKAN KARTU ---- */
const KARTU_GANTI_OTOMATIS = 5000;  // jeda ganti otomatis (milidetik), 0 = mati
const KARTU_JARAK_X = 6;            // geser ke kanan tiap tumpukan (%)
const KARTU_JARAK_Y = 7;            // geser ke atas tiap tumpukan (%)
const KARTU_MIRING = 4;             // kemiringan kartu (derajat)

if (certRoot) {
    const items = Array.from(certRoot.querySelectorAll('#certificate-data li')).map((li) => ({ ...li.dataset }));

    if (items.length) {
        const mainBox = document.getElementById('certificate-main');
        const thumbsEl = document.getElementById('certificate-thumbs');
        const stepBtns = certRoot.querySelectorAll('[data-cert-step]');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const total = items.length;
        let current = 0;
        let zTimer = 0;

        const mod = (n) => (n + total) % total;

        // satu kartu untuk tiap sertifikat
        mainBox.textContent = '';
        const cards = items.map((item) => {
            const card = document.createElement('div');
            card.className = 'certificate__card';
            const fallback = document.createElement('span');
            fallback.className = 'certificate__fallback';
            fallback.innerHTML = '<i class="fa-solid fa-certificate"></i><span></span>';
            fallback.lastChild.textContent = item.name || '';
            const img = document.createElement('img');
            img.className = 'certificate__photo';
            img.alt = item.name || '';
            img.decoding = 'async';
            img.draggable = false;
            img.hidden = true;
            img.onload = () => { img.hidden = false; fallback.hidden = true; };
            img.onerror = () => { img.hidden = true; fallback.hidden = false; };
            if (item.img) img.src = item.img;
            card.append(fallback, img);
            mainBox.append(card);
            return card;
        });

        const depth = (i) => mod(i - current);
        const posisi = (d) => {
            const n = Math.min(d, 3);
            return `translate3d(${n * KARTU_JARAK_X}%, ${-n * KARTU_JARAK_Y}%, 0) skewY(${KARTU_MIRING}deg)`;
        };

        function susun() {
            cards.forEach((card, i) => {
                const d = depth(i);
                card.style.transform = posisi(d);
                card.style.zIndex = String(total - d);
                card.style.opacity = d > 3 ? '0' : '1';
                card.setAttribute('aria-hidden', String(d !== 0));
            });
        }

        function showCert(index, dir = 0) {
            const lama = current;
            current = mod(index);
            const item = items[current];

            clearTimeout(zTimer);
            cards.forEach((card) => card.getAnimations().forEach((a) => a.cancel()));
            susun();

            if (dir && current !== lama && !reduceMotion.matches) {
                // maju: kartu depan jatuh lalu pindah ke belakang; mundur: sebaliknya
                const i = dir > 0 ? lama : current;
                const dari = dir > 0 ? 0 : total - 1;
                const ke = depth(i);
                const card = cards[i];
                card.style.zIndex = String(total - dari);
                // HP & tablet: kartu keluar ke samping supaya tidak menutupi teks di bawahnya
                const keluar = matchMedia('(max-width: 1024px)').matches ? '-110%, 0' : '0, 105%';
                card.animate(
                    [
                        { transform: posisi(dari), easing: 'cubic-bezier(0.4, 0, 0.6, 1)' },
                        { transform: `translate3d(${keluar}, 0) skewY(${KARTU_MIRING}deg)`, offset: 0.45, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
                        { transform: posisi(ke) }
                    ],
                    { duration: 900 }
                );
                zTimer = setTimeout(() => { card.style.zIndex = String(total - ke); }, 420);
            }

            certRoot.querySelector('.certificate__info .certificate__name').textContent = item.name || '';
            certRoot.querySelector('.certificate__info .certificate__meta').textContent = item.meta || '';
            certRoot.querySelector('.certificate__info .certificate__desc').textContent = item.desc || '';

            thumbsEl.querySelectorAll('.certificate__thumb').forEach((t, i) => {
                const active = i === current;
                t.setAttribute('aria-current', String(active));
                if (active) {
                    // geser daftar thumbnail saja (bukan halaman)
                    thumbsEl.scrollTo({
                        left: t.offsetLeft - thumbsEl.clientWidth / 2 + t.clientWidth / 2,
                        behavior: reduceMotion.matches ? 'auto' : 'smooth'
                    });
                }
            });
        }

        const dirTo = (i) => (i >= current ? 1 : -1);

        // ganti otomatis: berhenti saat tidak terlihat, disorot, atau sedang dipakai
        let autoTimer = 0;
        let terlihat = false;
        function jadwalkan() {
            clearTimeout(autoTimer);
            if (!KARTU_GANTI_OTOMATIS || total < 2 || reduceMotion.matches || !terlihat || document.hidden
                || certRoot.matches(':hover') || certRoot.querySelector(':focus-visible')) return;
            autoTimer = setTimeout(() => { showCert(current + 1, 1); jadwalkan(); }, KARTU_GANTI_OTOMATIS);
        }
        new IntersectionObserver(([entry]) => { terlihat = entry.isIntersecting; jadwalkan(); }, { threshold: 0.3 })
            .observe(mainBox);
        document.addEventListener('visibilitychange', jadwalkan);
        ['pointerenter', 'pointerleave', 'focusin', 'focusout', 'click', 'touchend'].forEach((type) => {
            certRoot.addEventListener(type, () => setTimeout(jadwalkan));
        });

        // thumbnail
        items.forEach((item, i) => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'certificate__thumb';
            btn.setAttribute('aria-label', `Tampilkan ${item.name || 'sertifikat ' + (i + 1)}`);
            btn.setAttribute('aria-current', 'false');
            btn.title = item.name || '';

            const num = document.createElement('span');
            num.textContent = String(i + 1);
            const img = document.createElement('img');
            img.src = item.img;
            img.alt = '';
            img.loading = 'lazy';
            img.decoding = 'async';
            img.onerror = () => img.remove();
            btn.append(num, img);

            btn.addEventListener('click', () => { if (i !== current) showCert(i, dirTo(i)); });

            li.append(btn);
            thumbsEl.append(li);
        });

        // panah
        stepBtns.forEach((btn) => {
            btn.disabled = total < 2;
            btn.addEventListener('click', () => {
                const dir = Number(btn.dataset.certStep);
                showCert(current + dir, dir);
            });
        });

        // keyboard
        certRoot.addEventListener('keydown', (e) => {
            if (total < 2) return;
            if (e.key === 'ArrowRight') { e.preventDefault(); showCert(current + 1, 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); showCert(current - 1, -1); }
        });

        // klik kartu = sertifikat berikutnya
        mainBox.addEventListener('click', () => { if (total > 1) showCert(current + 1, 1); });

        // geser dengan jari di HP
        let touchX = null;
        mainBox.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
        mainBox.addEventListener('touchend', (e) => {
            if (touchX === null) return;
            const dx = e.changedTouches[0].clientX - touchX;
            touchX = null;
            if (Math.abs(dx) > 40 && total > 1) {
                e.preventDefault();   // supaya geseran tidak dihitung sebagai klik juga
                const dir = dx < 0 ? 1 : -1;
                showCert(current + dir, dir);
            }
        });

        // sejajarkan atas deskripsi dengan ujung kanan atas kartu paling belakang
        const side = certRoot.querySelector('.certificate__side');
        function sejajarkan() {
            side.style.paddingTop = '0px';
            if (!matchMedia('(min-width: 901px)').matches) return; // HP: deskripsi ada di bawah kartu
            const card = cards[0];
            const n = Math.min(total - 1, 3);
            const sudutY = card.offsetTop
                - n * KARTU_JARAK_Y / 100 * card.offsetHeight
                + card.offsetWidth / 2 * Math.tan(KARTU_MIRING * Math.PI / 180);
            const jarak = mainBox.getBoundingClientRect().top + sudutY - side.getBoundingClientRect().top;
            side.style.paddingTop = Math.max(0, jarak) + 'px';
        }
        new ResizeObserver(sejajarkan).observe(mainBox);

        showCert(0);
    }
}

/* ==========================================================================
   PROJECT SECTION
   - Kartu dibuat otomatis dari <li> di dalam #project-data (lihat Index.html)
   - Tombol "Lihat Detail" membuka pop-up berisi deskripsi dan kartu-kartu
   ========================================================================== */

const projectGrid = document.getElementById('project-grid');

if (projectGrid) {
    // "> li" supaya <li> kartu detail tidak ikut dianggap project
    const projects = Array.from(document.querySelectorAll('#project-data > li')).map((li) => ({
        ...li.dataset,
        kartu: Array.from(li.querySelectorAll(':scope > ul > li'), (k) => ({ ...k.dataset }))
    }));

    function buat(tag, kelas, teks) {
        const el = document.createElement(tag);
        if (kelas) el.className = kelas;
        if (teks) el.textContent = teks;
        return el;
    }

    // ---- Pop-up detail (satu untuk semua project) ----
    const popup = buat('dialog', 'project-modal');
    const isi = buat('div', 'project-modal__box');
    const tutup = buat('button', 'project-modal__close');
    tutup.type = 'button';
    tutup.setAttribute('aria-label', 'Tutup');
    tutup.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    const atas = buat('header', 'project-modal__top');
    const judulPopup = buat('h3', 'project-modal__title');
    judulPopup.id = 'project-modal-title';
    const tahunPopup = buat('span', 'project__year');
    const descPopup = buat('p', 'project-modal__desc');
    const daftar = buat('ul', 'project-modal__grid');
    popup.setAttribute('aria-labelledby', judulPopup.id);
    atas.append(judulPopup, tahunPopup, descPopup);
    isi.append(atas, daftar);
    popup.append(tutup, isi);
    document.body.append(popup);

    function bukaDetail(p) {
        judulPopup.textContent = p.title || '';
        tahunPopup.textContent = p.year || '';
        descPopup.textContent = p.desc || '';
        daftar.replaceChildren(...p.kartu.map((k, i) => {
            const li = buat('li', 'project-modal__card');
            li.style.setProperty('--i', i); // urutan muncul
            li.append(buat('h4', '', k.title));
            if (k.text) li.append(buat('p', '', k.text));
            return li;
        }));
        document.body.style.overflow = document.documentElement.style.overflow = 'hidden';
        popup.showModal();
        isi.scrollTop = 0;
    }

    tutup.addEventListener('click', () => popup.close());
    // klik area gelap di luar pop-up
    popup.addEventListener('click', (e) => { if (e.target === popup) popup.close(); });
    popup.addEventListener('close', () => {
        document.body.style.overflow = document.documentElement.style.overflow = '';
    });

    // gambar dengan fallback ikon kalau file tidak ada
    function attachImage(img, fallback, src, alt) {
        img.hidden = true;
        fallback.hidden = false;
        img.onload = () => { img.hidden = false; fallback.hidden = true; };
        img.onerror = () => { img.hidden = true; fallback.hidden = false; };
        img.alt = alt || '';
        img.src = src || '';
    }

    // link luar (hanya dibuat kalau datanya diisi)
    function tautan(href, kelas, isiHtml, label) {
        const link = buat('a', kelas);
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener';
        link.innerHTML = isiHtml;
        if (label) link.setAttribute('aria-label', label);
        return link;
    }

    projects.forEach((p, i) => {
        const li = buat('li', 'reveal');
        const card = buat('article', 'project__card');

        const thumb = buat('div', 'project__thumb');
        const fb = buat('span', 'project__fallback');
        fb.innerHTML = '<i class="fa-solid fa-chart-line"></i>';
        const img = buat('img');
        img.loading = 'lazy';
        img.decoding = 'async';
        attachImage(img, fb, p.img, p.title);

        const bar = buat('div', 'project__bar');
        const info = buat('p', 'project__info');
        info.append(buat('span', '', String(i + 1).padStart(2, '0')));
        if (p.kategori) info.append(buat('span', '', p.kategori));
        info.append(buat('span', '', p.year));
        bar.append(info);
        if (p.live) bar.append(tautan(p.live, 'project__bar-link', 'Live &#8599;'));
        thumb.append(fb, img, bar);

        const body = buat('div', 'project__card-body');
        const head = buat('div', 'project__head');
        const teks = buat('div');
        teks.append(buat('p', 'project__role', p.peran), buat('h3', 'project__card-title', p.title));

        const aksi = buat('div', 'project__actions');
        const detail = buat('button', 'project__detail');
        detail.type = 'button';
        detail.innerHTML = '<i class="fa-solid fa-eye"></i> Lihat Detail';
        detail.addEventListener('click', () => bukaDetail(p));
        aksi.append(detail);
        if (p.repo) aksi.append(tautan(p.repo, 'project__repo', '<i class="fa-brands fa-github"></i>', 'GitHub'));
        head.append(teks, aksi);

        const tags = buat('ul', 'project__tags');
        (p.tech || '').split(',').map((t) => t.trim()).filter(Boolean)
            .forEach((t) => tags.append(buat('li', '', t)));

        body.append(head, buat('p', 'project__card-desc', p.desc), tags);
        card.append(thumb, body);
        li.append(card);
        projectGrid.append(li);
    });
}

const emailLink = document.querySelector('a.contact__link[href^="mailto:"]');

if (emailLink) {
    emailLink.addEventListener('click', (e) => {
        if (window.matchMedia('(pointer: coarse)').matches) return; // HP/tablet
        e.preventDefault();
        const to = emailLink.getAttribute('href').replace('mailto:', '');
        window.open(
            'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to),
            '_blank',
            'noopener'
        );
    });
}

/* ==========================================================================
   HAMBURGER MENU (layar <= 900px)
   Style.css sudah menyiapkan .nav__inner.is-open untuk menampilkan menu;
   di sini class itu dipasang / dilepas.
   - Klik tombol   : buka / tutup
   - Klik menu     : menu menutup setelah pindah section
   - Esc / klik di luar navbar / layar dilebarkan : menu menutup
   ========================================================================== */

const navInner = document.querySelector('.nav__inner');
const navToggle = document.getElementById('nav-toggle');

if (navInner && navToggle) {
    const navIcon = navToggle.querySelector('i');
    const navMq = window.matchMedia('(max-width: 900px)');

    function setNavOpen(open) {
        navInner.classList.toggle('is-open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
        navIcon.classList.toggle('fa-bars', !open);
        navIcon.classList.toggle('fa-xmark', open);
    }

    navToggle.addEventListener('click', () => {
        setNavOpen(!navInner.classList.contains('is-open'));
    });

    navLinks.forEach((a) => a.addEventListener('click', () => setNavOpen(false)));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navInner.classList.contains('is-open')) {
            setNavOpen(false);
            navToggle.focus();
        }
    });

    navMq.addEventListener('change', () => setNavOpen(false));
}

/* ==========================================================================
   SMOOTH SCROLL
   CSS "scroll-behavior: smooth" bisa dimatikan oleh pengaturan browser /
   Windows, jadi animasi scroll untuk link #section dibuat lewat JavaScript.
   Ubah SCROLL_DURATION untuk mengatur kecepatan (milidetik).
   ========================================================================== */
const SCROLL_DURATION = 900;
let scrollFrame = 0;

const stopSmoothScroll = () => cancelAnimationFrame(scrollFrame);

function smoothScrollTo(target) {
    stopSmoothScroll();
    const startY = window.scrollY;
    let startTime = null;

    const step = (now) => {
        if (startTime === null) startTime = now;
        const t = Math.min(1, (now - startTime) / SCROLL_DURATION);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        // posisi tujuan dihitung ulang tiap frame, kalau tinggi halaman berubah
        const maxY = document.documentElement.scrollHeight - window.innerHeight;
        const endY = Math.min(maxY, target.getBoundingClientRect().top + window.scrollY);
        window.scrollTo({ top: startY + (endY - startY) * eased, behavior: 'instant' });
        if (t < 1) scrollFrame = requestAnimationFrame(step);
    };
    scrollFrame = requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
        const target = document.getElementById(link.getAttribute('href').slice(1));
        if (!target || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        history.pushState(null, '', link.getAttribute('href'));
        smoothScrollTo(target);
    });
});

// pengguna scroll sendiri -> animasi dihentikan
['wheel', 'touchstart', 'mousedown', 'keydown'].forEach((type) => {
    window.addEventListener(type, stopSmoothScroll, { passive: true });
});

/* ---- Smooth scroll untuk roda mouse / touchpad ----
   HP dan tablet tidak diubah, scroll sentuhnya sudah halus dari browser.
   WHEEL_SMOOTH: makin kecil makin lembut, makin besar makin responsif. */
const WHEEL_SMOOTH = 12;
let wheelTarget = 0;
let wheelPos = 0;
let wheelFrame = 0;
let wheelTime = 0;

const stopWheelScroll = () => {
    cancelAnimationFrame(wheelFrame);
    wheelFrame = 0;
};

function wheelStep(now) {
    const dt = Math.min(0.05, Math.max(0, (now - wheelTime) / 1000));
    wheelTime = now;
    wheelPos += (wheelTarget - wheelPos) * (1 - Math.exp(-WHEEL_SMOOTH * dt));
    const done = Math.abs(wheelTarget - wheelPos) < 0.5;
    window.scrollTo({ top: done ? wheelTarget : wheelPos, behavior: 'instant' });
    wheelFrame = done ? 0 : requestAnimationFrame(wheelStep);
}

// true kalau kursor ada di area yang punya scroll sendiri (pop-up, menu, dll.)
function insideScrollArea(el) {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        if (el.matches('[popover], dialog, .project-modal')) return true;
        if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
    }
    return false;
}

window.addEventListener('wheel', (e) => {
    const locked = [document.documentElement, document.body]
        .some((el) => getComputedStyle(el).overflowY === 'hidden');
    if (e.defaultPrevented || e.ctrlKey || e.shiftKey || locked
        || Math.abs(e.deltaX) > Math.abs(e.deltaY)
        || matchMedia('(prefers-reduced-motion: reduce)').matches
        || insideScrollArea(e.target)) {
        stopWheelScroll();
        return;
    }
    e.preventDefault();

    if (!wheelFrame) {
        wheelPos = wheelTarget = window.scrollY;
        wheelTime = performance.now();
    }
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    wheelTarget = Math.min(maxY, Math.max(0, wheelTarget + e.deltaY * unit));
    if (!wheelFrame) wheelFrame = requestAnimationFrame(wheelStep);
}, { passive: false });

// klik menu, tarik scrollbar, sentuh, atau keyboard -> animasi roda dihentikan
['mousedown', 'touchstart', 'keydown'].forEach((type) => {
    window.addEventListener(type, stopWheelScroll, { passive: true });
});

/* ---- Experience: slide gambar ---- */
document.querySelectorAll('.experience__media').forEach((media) => {
    const track = media.querySelector('.experience__track');
    const dots = media.querySelector('.experience__dots');
    const total = track.children.length;
    if (total < 2) { media.querySelector('.experience__slider').style.display = 'none'; return; }
    const current = () => Math.round(track.scrollLeft / track.clientWidth) || 0;
    const go = (i) => track.scrollTo({ left: ((i + total) % total) * track.clientWidth, behavior: 'smooth' });
    for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Gambar ' + (i + 1));
        dot.addEventListener('click', () => go(i));
        dots.appendChild(dot);
    }
    const mark = () => [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === current()));
    media.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => go(current() + Number(b.dataset.step))));
    track.addEventListener('scroll', mark);
    mark();
});

/* ---- Experience: filter Magang / Kerja + tombol Lihat Semua ---- */
(() => {
    const filter = document.querySelector('.experience__filter');
    const button = document.querySelector('.experience__toggle');
    const daftar = [...document.querySelectorAll('.experience__list')];
    if (!filter || !button || !daftar.length) return;
    const label = [...filter.querySelectorAll('[data-jenis]')];
    const diam = matchMedia('(prefers-reduced-motion: reduce)');
    let aktif = 0;
    let terbuka = false;
    let sibuk = false;              // klik diabaikan selama kartu masih bergeser
    const LAMA_GESER = 700;         // lama kartu bergeser (milidetik)

    const daftarAktif = () => daftar.find((ul) => !ul.hidden);

    function tampilkan() {
        const jenis = label[aktif].dataset.jenis;
        daftar.forEach((ul) => ul.hidden = ul.dataset.jenis !== jenis);
        const kartu = [...daftarAktif().children];
        kartu.forEach((card, i) => card.hidden = !terbuka && i > 1);
        button.hidden = kartu.length <= 2;   // hanya muncul kalau pengalaman lebih dari 2
        button.setAttribute('aria-expanded', String(terbuka));
        button.textContent = terbuka ? 'Tampilkan Lebih Sedikit' : 'Lihat Semua Pengalaman';
    }

    // Kartu lama dan baru berdampingan lalu bergeser bersama, seperti satu deretan.
    // Salinan daftar lama dipakai supaya keduanya bisa tampil sekaligus.
    function buatLapisan(list) {
        const lapisan = list.cloneNode(true);
        lapisan.classList.add('experience__lapisan');
        lapisan.inert = true;
        lapisan.setAttribute('aria-hidden', 'true');
        lapisan.style.top = list.offsetTop + 'px';
        list.parentElement.append(lapisan);
        // salinan menampilkan foto yang sama dengan yang sedang dilihat
        const asli = list.querySelectorAll('.experience__track');
        lapisan.querySelectorAll('.experience__track').forEach((track, i) => track.scrollLeft = asli[i].scrollLeft);
        return lapisan;
    }

    async function geser(lapisan) {
        const baru = [...daftarAktif().children];
        const lama = [...lapisan.children];
        const opsi = { duration: LAMA_GESER, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'both' };
        const jarak = window.innerWidth;   // jarak antara kartu lama dan kartu di sampingnya

        // Kartu ke-1, 3, 5: gambar di kanan -> ke kanan. Kartu ke-2, 4, 6: ke kiri.
        const gerak = (kartu, dari, ke) => kartu.map((card, i) => {
            if (card.hidden) return null;
            const arah = i % 2 === 0 ? 1 : -1;
            return card.animate([
                { transform: `translateX(${arah * dari}px)` },
                { transform: `translateX(${arah * ke}px)` }
            ], opsi);
        }).filter(Boolean);

        const semua = [...gerak(lama, 0, jarak), ...gerak(baru, -jarak, 0)];
        await Promise.allSettled(semua.map((a) => a.finished));
        semua.forEach((a) => a.cancel());
    }

    // teks bergulir ke atas: yang lama keluar, yang baru masuk dari bawah
    function gulirTeks(lama, baru) {
        label.forEach((teks) => teks.classList.toggle('is-aktif', teks === baru));
        if (diam.matches) return;
        const opsi = { duration: 400, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };
        lama.animate([
            { transform: 'translateY(0)', visibility: 'visible' },
            { transform: 'translateY(-100%)', visibility: 'visible' }
        ], opsi);
        baru.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], opsi);
    }

    // kartu langsung dianggap sudah muncul, tanpa animasi naik bawaan .reveal
    function munculkan() {
        const kartu = [...daftarAktif().children];
        kartu.forEach((card) => { card.style.transition = 'none'; card.classList.add('is-revealed'); });
        daftarAktif().offsetHeight;   // terapkan dulu sebelum transisi dinyalakan lagi
        kartu.forEach((card) => card.style.transition = '');
    }

    filter.addEventListener('click', async () => {
        if (sibuk) return;
        sibuk = true;
        const lama = label[aktif];
        aktif = (aktif + 1) % label.length;
        gulirTeks(lama, label[aktif]);
        if (!diam.matches) {   // ikon berputar satu kali setiap diklik
            filter.querySelector('i').animate(
                [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
                { duration: 600, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
            );
        }

        const list = daftarAktif();
        const wadah = list.parentElement;
        let lapisan = null;
        if (!diam.matches) {
            wadah.style.minHeight = wadah.offsetHeight + 'px';   // halaman tidak meloncat saat bergeser
            lapisan = buatLapisan(list);
        }
        terbuka = false;
        tampilkan();
        munculkan();

        if (lapisan) {
            await geser(lapisan);
            lapisan.remove();
            wadah.style.minHeight = '';
        }
        sibuk = false;
    });

    button.addEventListener('click', () => {
        if (sibuk) return;
        terbuka = !terbuka;
        tampilkan();
        daftar.forEach((ul) => [...ul.children].slice(2).forEach((card) => card.classList.add('is-revealed')));
    });

    tampilkan();
})();

/* ==========================================================================
   BEKUKAN ANIMASI DI LUAR LAYAR
   Section yang belum terlihat diberi class is-frozen (lihat mainstyle.css).
   ========================================================================== */
if ('IntersectionObserver' in window) {
    const freezeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle('is-frozen', !entry.isIntersecting);
        });
    });
    document.querySelectorAll('#content section[id]').forEach((section) => freezeObserver.observe(section));
}

/* ==========================================================================
   EXPERIENCE: animasi geser ala carousel 3D
   SUDUT_GESER = besar putaran gambar saat digeser (0 = tanpa putaran).
   ========================================================================== */
const SUDUT_GESER = 0;

document.querySelectorAll('.experience__track').forEach((track) => {
    // tiap gambar dibungkus, supaya putaran tidak mengganggu posisi berhenti geser
    const gambar = [...track.querySelectorAll(':scope > img')].map((img) => {
        const bingkai = document.createElement('div');
        bingkai.className = 'experience__slide';
        img.before(bingkai);
        bingkai.appendChild(img);
        img.draggable = false;
        return img;
    });
    const diam = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const putar = () => {
        frame = 0;
        const lebar = track.clientWidth;
        if (!lebar) return;
        gambar.forEach((img, i) => {
            const jarak = Math.max(-1, Math.min(1, i - track.scrollLeft / lebar));
            img.style.transform = diam.matches || Math.abs(jarak) < 0.001
                ? ''
                : `perspective(900px) rotateY(${-jarak * SUDUT_GESER}deg)`;
        });
    };
    const jadwalkan = () => { if (!frame) frame = requestAnimationFrame(putar); };
    track.addEventListener('scroll', jadwalkan, { passive: true });
    window.addEventListener('resize', jadwalkan);
    putar();

    // geser dengan mouse (di HP sudah bisa digeser dengan jari)
    let awal = null;
    let timer = 0;
    track.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0 || gambar.length < 2) return;
        clearTimeout(timer);
        awal = { x: e.clientX, kiri: track.scrollLeft, urutan: Math.round(track.scrollLeft / track.clientWidth) };
        track.setPointerCapture(e.pointerId);
        track.classList.add('is-dragging');
    });
    track.addEventListener('pointermove', (e) => {
        if (awal) track.scrollLeft = awal.kiri - (e.clientX - awal.x);
    });
    const lepas = (e) => {
        if (!awal) return;
        const geser = e.clientX - awal.x;
        const arah = Math.abs(geser) > 50 ? -Math.sign(geser) : 0;
        const tujuan = Math.max(0, Math.min(gambar.length - 1, awal.urutan + arah));
        awal = null;
        track.scrollTo({ left: tujuan * track.clientWidth, behavior: 'smooth' });
        // snap dinyalakan lagi setelah gambar sampai di tujuan
        timer = setTimeout(() => track.classList.remove('is-dragging'), 600);
    };
    track.addEventListener('pointerup', lepas);
    track.addEventListener('pointercancel', lepas);
});
/* ---- Experience: card stack ---- */
(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const daftar = [...document.querySelectorAll('.experience__list')];

    function susun() {
        daftar.forEach((ul) => {
            const kartu = [...ul.children].filter((c) => !c.hidden);
            // kartu yang lebih tinggi dari layar menempel saat bagian bawahnya sudah terlihat
            const atas = kartu.map((c, i) => Math.min(100 + i * 18, innerHeight - c.offsetHeight - 16));
            const posisi = kartu.map((c) => c.getBoundingClientRect().top);
            kartu.forEach((c, i) => {
                // makin banyak kartu yang menimpa, makin kecil
                let tumpuk = 0;
                for (let j = i + 1; j < kartu.length; j++) {
                    tumpuk += Math.max(0, Math.min(1, 1 - (posisi[j] - atas[j]) / c.offsetHeight));
                }
                c.style.top = atas[i] + 'px';
                c.style.scale = 1 - tumpuk * 0.05;
            });
        });
    }

    addEventListener('scroll', susun, { passive: true });
    addEventListener('resize', susun);
    const ukur = new ResizeObserver(susun);   // filter, "Lihat Semua", gambar selesai dimuat
    daftar.forEach((ul) => ukur.observe(ul));
})();

/* ---- Semua elemen: mengecil saat keluar layar, normal saat terlihat ----
   KECIL = ukuran saat di luar layar (1 = efek mati). Navbar dan pop-up tidak ikut. */
(() => {
    const KECIL = 0.6;
    const PILIH = 'h1, h2, h3, h4, h5, p, img, li, a, button, .education__card, .project__card, '
        + '.certificate__main, .certificate__preview, .certificate__slider, .experience__slider';
    // kartu Experience punya efek tumpuk sendiri; di Education hanya periode dan card yang mengecil (garis & poin tetap)
    const KECUALI = '#preloader, #nav, dialog, [popover], .project-modal, .about-popup, .hero__lanyard';
    const konten = document.getElementById('content') || document.body;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let antre = false;
    function ukur() {
        antre = false;
        const cocok = (el) => el.matches(PILIH) && !el.matches('.experience__card, .education__item');
        const daftar = [...konten.querySelectorAll(PILIH)].filter((el) => {
            if (!cocok(el) || el.closest(KECUALI)) return false;
            // kalau induknya sudah ikut mengecil, anaknya tidak perlu (supaya tidak dobel)
            for (let i = el.parentElement; i && i !== konten; i = i.parentElement) {
                if (cocok(i)) return false;
            }
            return true;
        });
        // baca semua posisi dulu, baru ubah, supaya ringan
        const skala = daftar.map((el) => {
            const r = el.getBoundingClientRect();
            const tinggi = el.offsetHeight;
            if (!tinggi) return 1;
            // titik tengah tidak terpengaruh scale; di timeline, animasi keluar card (translate) juga diabaikan
            const item = el.closest('.education__item');
            const tengah = item
                ? item.getBoundingClientRect().top + el.offsetTop + tinggi / 2
                : r.top + r.height / 2;
            const zona = Math.min(tinggi, innerHeight * 0.25);
            const masuk = Math.min(innerHeight - (tengah - tinggi / 2), tengah + tinggi / 2) / zona;
            return KECIL + (1 - KECIL) * Math.max(0, Math.min(1, masuk));
        });
        daftar.forEach((el, i) => { el.style.scale = skala[i]; });
    }
    const jadwal = () => {
        if (!antre) { antre = true; requestAnimationFrame(ukur); }
    };

    addEventListener('scroll', jadwal, { passive: true });
    addEventListener('resize', jadwal);
    new ResizeObserver(jadwal).observe(konten);   // konten tampil, filter, gambar selesai dimuat
    jadwal();
})();