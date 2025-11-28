// js/education.js
document.addEventListener('DOMContentLoaded', () => {
  // Animation d'apparition douce pour les cartes
  const cards = document.querySelectorAll('.edu-card, .card');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    cards.forEach(c => obs.observe(c));
  }

  // Ouvrir/fermer les <details> en cliquant sur le titre précédent
  document.querySelectorAll('.card h3').forEach(title => {
    title.style.cursor = 'pointer';
    title.addEventListener('click', () => {
      const details = title.closest('.card').querySelector('details');
      if (details) details.open = !details.open;
    });
  });
});
  