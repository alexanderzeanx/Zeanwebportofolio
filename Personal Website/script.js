window.scrollTo({top:0, left:0, behavior:'instant'})
history.scrollRestoration = 'manual'

/* ==========================================================================
   ADDED: PRELOADER -> CONTENT HANDOFF
   Konten utama (#content) TIDAK dimuat/ditampilkan secara
   otomatis. Class 'content-ready' pada <body> -- yang di Style.css
   men-trigger fade-in #content DAN melepas pause dari semua
   animasi entrance di dalamnya -- HANYA ditambahkan lewat closePreloaderNow(),
   yaitu saat user mengklik tombol "Let's Go". Tidak ada timer atau animasi
   yang memaksa konten tampil dengan sendirinya.
   ========================================================================== */

const preloaderEl = document.getElementById('preloader');
let preloaderClosed = false;

if (!preloaderEl) {
    // Fallback kalau elemen preloader tidak ditemukan -> langsung tampilkan konten
    document.body.classList.add('content-ready');
}

const letsGoBtn = document.getElementById('preloader-button');

function closePreloaderNow() {
    if (preloaderClosed || !preloaderEl) return;
    preloaderClosed = true;

    preloaderEl.style.transition = 'transform 3s ease';
    // -100% = setinggi preloader sendiri, jadi tetap pas walau layar HP berubah tinggi
    preloaderEl.style.transform = 'translateY(-100%)';

    // Setelah selesai naik, sembunyikan total supaya tidak bisa muncul lagi
    preloaderEl.addEventListener('transitionend', (e) => {
        if (e.target === preloaderEl && e.propertyName === 'transform') {
            preloaderEl.style.display = 'none';
        }
    });

    document.body.classList.add('content-ready');
    
}

if (letsGoBtn) {
    // Tandai tombol bisa diklik hanya setelah animasi fade-in-nya selesai
    letsGoBtn.addEventListener('animationend', (e) => {
        if (e.animationName === 'preloader-cta-fade-in') {
            letsGoBtn.classList.add('is-interactive');
        }
    });

    letsGoBtn.addEventListener('click', closePreloaderNow);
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
   ABOUT SECTION - scroll reveal
   ========================================================================== */

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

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
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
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
   EDUCATION SECTION - klik kartu untuk menampilkan foto sekolah
   Klik kartu yang sama sekali lagi untuk menutup.
   ========================================================================== */

const eduCards = document.querySelectorAll('.education__card');
const eduBackgrounds = document.querySelectorAll('.education__bg');

eduCards.forEach((card) => {
    card.addEventListener('click', () => {
        const open = card.getAttribute('aria-pressed') !== 'true';
        eduCards.forEach((c) => c.setAttribute('aria-pressed', String(open && c === card)));
        eduBackgrounds.forEach((bg) => {
            bg.classList.toggle('is-active', open && bg.dataset.school === card.dataset.school);
        });
    });
});

/* Garis timeline vertikal terisi mengikuti scroll */
const eduTrackFill = document.getElementById('edutrackfill');
const eduTrack = document.querySelector('.education__trackline');

function updateEduTimelineFill() {
    if (!eduTrackFill || !eduTrack) return;
    const rect = eduTrack.getBoundingClientRect();
    if (!rect.height) return; // konten belum ditampilkan
    const progress = (window.innerHeight * 0.88 - rect.top) / rect.height;
    eduTrackFill.style.height = Math.min(1, Math.max(0, progress)) * 100 + '%';
}

window.addEventListener('scroll', () => requestAnimationFrame(updateEduTimelineFill), { passive: true });
window.addEventListener('resize', updateEduTimelineFill);

/* ==========================================================================
   SERTIFIKAT
   - Kartu besar   : sertifikat yang aktif
   - Kartu preview : gambar kecil + deskripsi sertifikat yang sedang dipilih
   - Slider        : tombol panah, thumbnail, tombol keyboard <- ->, geser di HP
   Data diambil dari <li> di dalam #cert-data (lihat Index.html).
   ========================================================================== */

const certRoot = document.getElementById('cert-slider');

if (certRoot) {
    const items = Array.from(certRoot.querySelectorAll('#cert-data li')).map((li) => ({ ...li.dataset }));

    if (items.length) {
        const mainBox = document.getElementById('cert-main');
        const prevBox = document.getElementById('cert-preview');
        const thumbsEl = document.getElementById('cert-thumbs');
        const stepBtns = certRoot.querySelectorAll('[data-cert-step]');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const total = items.length;
        let current = 0;

        const mod = (n) => (n + total) % total;

        // pasang gambar; kalau file tidak ada tampilkan kartu pengganti berisi nama
        function setImage(box, item) {
            const img = box.querySelector('img');
            const fallback = box.querySelector('.education__cert-fallback');
            const fbText = fallback.querySelector('span');
            if (fbText) fbText.textContent = item.name || '';

            const show = () => { img.hidden = false; fallback.hidden = true; };
            const fail = () => { img.hidden = true; fallback.hidden = false; };

            img.onload = show;
            img.onerror = fail;
            img.alt = item.name || '';

            if (img.getAttribute('src') !== item.img) {
                img.hidden = true;
                fallback.hidden = false;
                img.src = item.img;
            } else if (img.complete) {
                (img.naturalWidth ? show : fail)();
            }
        }

        function showPreview(index) {
            const item = items[index];
            setImage(prevBox, item);
            certRoot.querySelector('.education__cardsecond-desc .education__cert-name').textContent = item.name || '';
            certRoot.querySelector('.education__cardsecond-desc .education__cert-meta').textContent = item.meta || '';
            certRoot.querySelector('.education__cardsecond-desc .education__cert-desc').textContent = item.desc || '';
        }

        function showCert(index, dir = 0) {
            current = mod(index);
            const item = items[current];

            setImage(mainBox, item);

            if (dir && !reduceMotion.matches) {
                mainBox.animate(
                    [{ opacity: 0, translate: `${dir * 40}px 0` }, { opacity: 1, translate: '0 0' }],
                    { duration: 450, easing: 'ease' }
                );
            }

            showPreview(current);

            thumbsEl.querySelectorAll('.education__cert-thumb').forEach((t, i) => {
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

        // thumbnail
        items.forEach((item, i) => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'education__cert-thumb';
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

        // geser dengan jari di HP
        let touchX = null;
        mainBox.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
        mainBox.addEventListener('touchend', (e) => {
            if (touchX === null) return;
            const dx = e.changedTouches[0].clientX - touchX;
            touchX = null;
            if (Math.abs(dx) > 40 && total > 1) {
                const dir = dx < 0 ? 1 : -1;
                showCert(current + dir, dir);
            }
        });

        showCert(0);
    }
}

/* ==========================================================================
   PROJECT SECTION
   - Kartu dibuat otomatis dari <li> di dalam #project-data (lihat Index.html)
   - Tombol "Download File" mengunduh file dari atribut data-file
   ========================================================================== */

const projectGrid = document.getElementById('project-grid');

if (projectGrid) {
    const projects = Array.from(document.querySelectorAll('#project-data li')).map((li) => ({ ...li.dataset }));

    // gambar dengan fallback ikon kalau file tidak ada
    function attachImage(img, fallback, src, alt) {
        img.hidden = true;
        fallback.hidden = false;
        img.onload = () => { img.hidden = false; fallback.hidden = true; };
        img.onerror = () => { img.hidden = true; fallback.hidden = false; };
        img.alt = alt || '';
        img.src = src || '';
    }

    projects.forEach((p) => {
        const li = document.createElement('li');
        li.className = 'reveal';

        const card = document.createElement('article');
        card.className = 'project__card';

        const thumb = document.createElement('div');
        thumb.className = 'project__thumb';
        const fb = document.createElement('span');
        fb.className = 'project__fallback';
        fb.innerHTML = '<i class="fa-solid fa-chart-line"></i>';
        const img = document.createElement('img');
        img.loading = 'lazy';
        img.decoding = 'async';
        attachImage(img, fb, p.img, p.title);
        thumb.append(fb, img);

        const body = document.createElement('div');
        body.className = 'project__card-body';
        const year = document.createElement('span');
        year.className = 'project__year';
        year.textContent = p.year || '';
        const title = document.createElement('h3');
        title.className = 'project__card-title';
        title.textContent = p.title || '';
        const desc = document.createElement('p');
        desc.className = 'project__card-desc';
        desc.textContent = p.desc || '';

        const download = document.createElement('a');
        download.className = 'project__download';
        download.innerHTML = '<i class="fa-solid fa-download"></i> Download File';
        if (p.file) {
            download.href = p.file;
            download.setAttribute('download', '');
        } else {
            download.classList.add('is-disabled');
            download.setAttribute('aria-disabled', 'true');
            download.setAttribute('role', 'link');
        }

        body.append(year, title, desc, download);
        card.append(thumb, body);
        li.append(card);
        projectGrid.append(li);
        revealObserver.observe(li);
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
