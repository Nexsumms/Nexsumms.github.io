document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. ANIMATION D'APPARITION (SCROLL REVEAL) --- */
    // Cela fait juste apparaître les éléments doucement quand on descend
    const elementsToAnimate = document.querySelectorAll(
        '.bento-item, .hw-card, .step-item, .media-item, .results-box, .info-section, .hero-content'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Une fois affiché, on arrête de surveiller pour économiser des ressources
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 });

    elementsToAnimate.forEach(el => {
        // État de départ : invisible et légèrement plus bas
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        
        observer.observe(el);
    });

    /* --- 2. BARRE DE NAVIGATION DYNAMIQUE --- */
    // Change la taille du menu quand on scroll
    const nav = document.querySelector('.glass-nav');
    if(nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.style.padding = '10px 30px';
                nav.style.background = 'rgba(5, 8, 16, 0.95)';
            } else {
                nav.style.padding = '15px 30px';
                nav.style.background = 'rgba(5, 8, 16, 0.85)';
            }
        });
    }
});