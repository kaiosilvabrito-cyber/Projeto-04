/**
 * PROJETO INOVATECH - MAIN SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar ícones
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Header dinâmico
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    });

    // Scroll Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal--active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .hero__content, .hero__image-wrapper').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // Feedback botões
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => this.style.transform = '', 100);
            console.log(`Botão "${this.innerText.trim()}" clicado!`);
        });
    });
});
