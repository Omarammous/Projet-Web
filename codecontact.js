// js/codecontact.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');
  const resetBtn = document.getElementById('resetBtn');
  const sendBtn = document.getElementById('sendBtn');

  function showStatus(msg, ok=true) {
    if (!status) return;
    status.textContent = msg;
    status.style.color = ok ? 'green' : 'crimson';
  }

  function validateEmail(email) {
    // simple regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    // validation
    if (!name) { showStatus('Veuillez indiquer votre nom.', false); form.name.focus(); return; }
    if (!email || !validateEmail(email)) { showStatus('Email invalide.', false); form.email.focus(); return; }
    if (!message || message.length < 10) { showStatus('Le message est trop court (min 10 caractères).', false); form.message.focus(); return; }

    // disable UI while "sending"
    sendBtn.disabled = true;
    showStatus('Envoi en cours…');

    // simulate send (demo): store locally and show success
    setTimeout(() => {
      try {
        const key = 'contacts_v1';
        const arr = JSON.parse(localStorage.getItem(key) || '[]');
        arr.push({ name, email, subject, message, date: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(arr));
        showStatus('Message envoyé (stocké localement). Merci !');
        form.reset();
      } catch (err) {
        showStatus('Erreur lors de l\'enregistrement local.', false);
      } finally {
        sendBtn.disabled = false;
      }
    }, 700);
  });

  resetBtn.addEventListener('click', () => {
    if (confirm('Réinitialiser le formulaire ?')) {
      form.reset();
      showStatus('');
    }
  });
});
