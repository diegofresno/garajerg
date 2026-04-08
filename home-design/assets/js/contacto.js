/* ═══════════════════════════════════════════
   CONTACTO — Form validation, captcha & honeypot
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('contactForm');
    if (!form) return;

    const captchaQuestion = document.getElementById('captchaQuestion');
    const captchaInput = document.getElementById('captcha');
    const honeypot = form.querySelector('[name="website"]');
    const successMsg = document.getElementById('formSuccess');
    const errorMsg = document.getElementById('formError');
    const errorText = document.getElementById('formErrorText');
    const submitBtn = form.querySelector('button[type="submit"]');

    let captchaAnswer = 0;

    // Generate math captcha
    const generateCaptcha = () => {
        const a = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 10) + 1;
        captchaAnswer = a + b;
        captchaQuestion.textContent = `${a} + ${b} = ?`;
    };

    generateCaptcha();

    // Form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Hide previous messages
        successMsg.style.display = 'none';
        errorMsg.style.display = 'none';

        // Honeypot check — if filled, it's a bot
        if (honeypot && honeypot.value !== '') {
            // Silently pretend success to the bot
            successMsg.style.display = 'flex';
            form.reset();
            generateCaptcha();
            return;
        }

        // Captcha check
        const userAnswer = parseInt(captchaInput.value, 10);
        if (userAnswer !== captchaAnswer) {
            errorText.textContent = 'La respuesta de verificación no es correcta. Inténtalo de nuevo.';
            errorMsg.style.display = 'flex';
            captchaInput.value = '';
            captchaInput.focus();
            generateCaptcha();
            return;
        }

        // Timestamp check — if submitted in less than 3 seconds, likely a bot
        const formLoadTime = form.dataset.loadTime;
        if (formLoadTime && (Date.now() - parseInt(formLoadTime, 10)) < 3000) {
            successMsg.style.display = 'flex';
            form.reset();
            generateCaptcha();
            return;
        }

        // All validations passed — in static version, show success
        // In WordPress, this will be an AJAX POST to the backend
        const recipient = form.dataset.recipient; // garajerg@gmail.com

        // Disable button while "sending"
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        // Simulate send (replace with real AJAX in WordPress)
        setTimeout(() => {
            successMsg.style.display = 'flex';
            form.reset();
            generateCaptcha();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar mensaje';

            // Scroll to success message
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 1000);
    });

    // Store load time for timing check
    form.dataset.loadTime = Date.now().toString();

});
