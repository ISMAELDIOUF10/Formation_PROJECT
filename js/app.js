import { initChatbot } from './chatbot.js';

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Init Chatbot
    initChatbot();

    // 2. Gestion Formulaire (Validation basique)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            
            btn.innerText = 'Envoi en cours...';
            btn.style.opacity = '0.7';
            
            setTimeout(() => {
                btn.innerText = 'Message envoyé !';
                btn.style.background = '#10b981'; // Vert succès
                form.reset();
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    });

    // 3. Animation au Scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Ne jouer qu'une fois
            }
        });
    }, observerOptions);

    // Cibler les éléments à animer
    const animatedElements = document.querySelectorAll('.card, .hero h1, .hero p, .section-title, .grid-2 > *');
    animatedElements.forEach(el => {
        el.classList.add('fade-up'); // Ajoute la classe de base CSS
        observer.observe(el);
    });
});