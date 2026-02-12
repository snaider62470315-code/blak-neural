
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bookingForm');
    const telegramNumber = '943644018'; // The base number

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const countryCode = document.getElementById('countryCode').value; // e.g., '51'
        const phone = document.getElementById('phone').value.trim();

        // Simple validation
        if (!name || !email || !phone) {
            alert('Por favor, completa todos los campos.');
            return;
        }

        // Format message
        const message = `
🌟 *Nueva Solicitud de Reunión - Black Neural* 🌟

👤 *Nombre:* ${name}
📧 *Email:* ${email}
📱 *Teléfono:* +${countryCode} ${phone}

_El cliente desea reservar una reunión para discutir estrategias._
        `.trim();

        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);

        // Construct Telegram URL
        // We use the phone number format. Note: This requires the user to have privacy settings that allow finding by phone number.
        // A username (e.g., t.me/username) is more reliable if available.
        const fullPhoneNumber = '51' + telegramNumber;
        const telegramLink = `https://t.me/+${fullPhoneNumber}`;

        // Visual feedback
        const btnText = document.querySelector('.btn-text');
        const originalText = btnText.innerText;
        const btn = document.querySelector('.submit-btn');

        btnText.innerText = 'Redirigiendo a Telegram...';
        btn.style.opacity = '0.8';
        btn.disabled = true;

        // Open Telegram after a brief delay to show the interaction
        setTimeout(() => {
            window.open(telegramLink, '_blank');

            // Reset form
            btnText.innerText = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
            form.reset();
        }, 1500);
    });

    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
