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
    preloaderEl.style.transform = 'translateY(-100%)';

    preloaderEl.addEventListener('transitionend', () => {
    }, { once: true });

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

    // Enter = klik tombol "Let's Go", tanpa harus memfokuskan tombol dulu
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' || preloaderClosed) return;
        if (!letsGoBtn.classList.contains('is-interactive')) return; // tombol belum selesai muncul
        e.preventDefault();
        closePreloaderNow();
    });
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

/* Garis timeline vertikal terisi mengikuti scroll,
   dan kartu "edu-reveal" baru muncul saat garis menyentuh titiknya */
const eduTrackFill = document.getElementById('edutrackfill');
const eduTrack = document.querySelector('.education__trackline');
const eduRevealItems = document.querySelectorAll('.edu-reveal');

function updateEduTimelineFill() {
    if (!eduTrackFill || !eduTrack) return;
    const rect = eduTrack.getBoundingClientRect();
    if (!rect.height) return; // konten belum ditampilkan

    // Garis tetap terisi menerus mengikuti scroll (seperti biasa)
    const progress = (window.innerHeight * 0.88 - rect.top) / rect.height;
    const clamped = Math.min(1, Math.max(0, progress));
    eduTrackFill.style.height = clamped * 100 + '%';

    // offsetTop tidak terpengaruh transform (translateY saat belum reveal),
    // jadi posisi titik (dot) di sini stabil & akurat terhadap tinggi track.
    // trackHeight pakai offsetHeight dgn acuan yang sama (education__trackline
    // di-stretch top:0/bottom:0 mengikuti tinggi .education__track).
    const trackHeight = eduTrack.offsetHeight || rect.height;

    eduRevealItems.forEach((item) => {
        const dotOffset = item.offsetTop + item.offsetHeight / 2;
        const dotPercent = dotOffset / trackHeight;

        // Kartu muncul persis saat ujung garis menyentuh titiknya
        item.classList.toggle('is-revealed', dotPercent <= clamped);
    });
}

window.addEventListener('scroll', () => requestAnimationFrame(updateEduTimelineFill), { passive: true });
window.addEventListener('resize', updateEduTimelineFill);
updateEduTimelineFill(); // set state awal saat halaman dimuat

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

        const detail = buat('button', 'project__detail');
        detail.type = 'button';
        detail.innerHTML = '<i class="fa-solid fa-eye"></i> Lihat Detail';
        detail.addEventListener('click', () => bukaDetail(p));

        body.append(year, title, desc, detail);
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

/* ==========================================================================
   SKILLS SLIDER - data dari #skill-data di index.html
   ========================================================================== */
const skillRoot = document.getElementById('skill-slider');

if (skillRoot) {
    const stage = skillRoot.querySelector('.skill__stage');
    const dotsBox = skillRoot.querySelector('.skill__dots');
    const make = (tag, cls, text) => {
        const el = document.createElement(tag);
        if (cls) el.className = cls;
        if (text) el.textContent = text;
        return el;
    };

    const cards = Array.from(document.querySelectorAll('#skill-data > li'), (li) => {
        const card = make('article', 'skill__card');
        const info = make('div', 'skill__info');
        const icon = make('span', 'skill__icon');
        icon.append(make('i', `fa-solid ${li.dataset.icon || 'fa-star'}`));
        // logo pilihan dari gambar.js; ikon lama tetap dipakai kalau kosong / file tidak ada
        const namaLogo = GAMBAR[li.dataset.ikon];
        if (namaLogo) {
            const logo = make('img');
            logo.alt = '';
            logo.style.cssText = 'width: 60%; height: 60%; object-fit: contain;';
            logo.onload = () => icon.replaceChildren(logo);
            logo.src = FOLDER_GAMBAR + namaLogo;
        }
        info.append(icon, make('h3', 'skill__name', li.dataset.title), make('p', 'skill__desc', li.dataset.desc));
        card.append(info);

        const images = make('ul', 'skill__images');
        li.querySelectorAll(':scope > ul > li').forEach(({ dataset }) => {
            const item = make('li', 'skill__item');
            const img = make('img');
            img.alt = '';
            img.draggable = false;
            img.onerror = () => img.replaceWith(make('i', 'fa-solid fa-image'));
            img.src = dataset.img || '';
            item.append(img, make('span', '', dataset.name));
            images.append(item);
        });
        if (images.children.length) card.append(images);
        stage.append(card);
        return card;
    });

    const total = cards.length;
    const half = Math.floor(total / 2);
    let current = 0;

    function showSkill(index) {
        const next = (index + total) % total;
        // arah & jumlah langkah perpindahan (+ = ke kartu berikutnya)
        const shift = ((next - current + total + half) % total) - half;
        current = next;

        cards.forEach((card, i) => {
            let d = ((i - current + total + half) % total) - half;
            const lama = card.dataset.d;

            if (lama !== undefined && Number(lama) - shift !== d) {
                if (Math.abs(d) <= 1) {
                    // kartu masuk dari sisi seberang: taruh dulu di luar layar, lalu geser masuk
                    card.style.transition = 'none';
                    card.style.setProperty('--d', d + shift);
                    void card.offsetWidth;
                    card.style.transition = '';
                } else {
                    // kartu keluar: teruskan gesernya ke arah yang sama
                    d = Math.max(-2, Math.min(2, Number(lama) - shift));
                }
            }

            card.dataset.d = d;
            card.style.setProperty('--d', d);
            card.classList.toggle('is-active', d === 0);
            card.classList.toggle('is-side', Math.abs(d) === 1);
            card.setAttribute('aria-hidden', String(i !== current));
        });
        Array.from(dotsBox.children).forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
    }

    cards.forEach((card, i) => {
        card.addEventListener('click', () => { if (i !== current) showSkill(i); });
        const dot = make('button', 'skill__dot');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Skill ${i + 1}`);
        dot.addEventListener('click', () => showSkill(i));
        dotsBox.append(dot);
    });

    skillRoot.querySelector('.skill__step--prev').addEventListener('click', () => showSkill(current - 1));
    skillRoot.querySelector('.skill__step--next').addEventListener('click', () => showSkill(current + 1));
    stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); showSkill(current - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); showSkill(current + 1); }
    });

    let startX = null;
    stage.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) showSkill(current + (dx < 0 ? 1 : -1));
    });

    if (total) showSkill(0);
}