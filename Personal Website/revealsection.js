// REVEAL: elemen ber-class "reveal" muncul saat di-scroll ke layar
// Dimuat setelah script.js supaya kartu project ikut terdeteksi
(() => {
    const pengamat = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                pengamat.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.reveal').forEach((el) => pengamat.observe(el));
})();