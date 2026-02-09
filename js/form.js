export function initForms() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Honeypot check
            const honeypot = form.querySelector('input[name="website_url"]');
            if (honeypot && honeypot.value) return; // Bot detected

            let isValid = true;
            const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
            
            inputs.forEach(input => {
                const errorDisplay = input.nextElementSibling;
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                    if (errorDisplay) errorDisplay.style.display = 'block';
                } else {
                    input.style.borderColor = 'var(--border)';
                    if (errorDisplay) errorDisplay.style.display = 'none';
                }
            });

            if (isValid) {
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.innerText;
                btn.innerText = 'Envoyé !';
                btn.disabled = true;
                setTimeout(() => {
                    form.reset();
                    btn.innerText = originalText;
                    btn.disabled = false;
                    alert('Message reçu. Nous vous recontactons sous 24h.');
                }, 1500);
            }
        });
    });
}