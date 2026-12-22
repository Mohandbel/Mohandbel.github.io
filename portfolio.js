// Projet Citiz : 100 carrés, 24 sans solution de mobilité.
// Ordre fixe, pour obtenir le même dessin à chaque visite.
const withoutOption = new Set([
    0, 1, 2, 5, 8, 9, 10, 11, 19, 20, 29, 30, 39, 49, 60, 69, 70, 79, 80, 81, 88, 89, 90, 99,
]);
const squares = document.getElementById('squares');
for (let i = 0; i < 100; i++) {
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', (i % 10) * 40);
    rect.setAttribute('y', Math.floor(i / 10) * 40);
    rect.setAttribute('width', 38);
    rect.setAttribute('height', 38);
    if (withoutOption.has(i)) rect.setAttribute('class', 'without');
    squares.append(rect);
}

// Formulaire de contact
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours…';
    formMessage.textContent = '';
    formMessage.className = 'form-message';

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`Formspree a répondu ${response.status}`);
        formMessage.classList.add('success');
        formMessage.textContent = 'Message envoyé. Je vous réponds dès que possible.';
        form.reset();
    } catch {
        formMessage.classList.add('error');
        formMessage.textContent =
            'Le message n’est pas parti. Réessayez, ou écrivez à belkacemmohand2004@gmail.com.';
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer le message';
    }
});
