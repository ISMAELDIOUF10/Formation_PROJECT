export function initNavigation() {
    const path = window.location.pathname;
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        if (link.getAttribute('href') === path.split('/').pop() || (path === '/' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });
}