// js/experience.js (robuste)
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.timeline-item');
  if (!items || items.length === 0) {
    console.warn('timeline: aucun élément trouvé (.timeline-item). Vérifie le HTML.');
    return;
  }

  // Si IntersectionObserver disponible -> animation progressive
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.22 });

    items.forEach(i => obs.observe(i));
  } else {
    // fallback : pas d'IntersectionObserver => affiche tout
    items.forEach(i => i.classList.add('visible'));
    console.info('timeline: IntersectionObserver non supporté, affichage fallback appliqué.');
  }

  // rendre titres cliquables pour ouvrir details (usability)
  document.querySelectorAll('.timeline-item h3').forEach(h => {
    h.style.cursor = 'pointer';
    h.addEventListener('click', () => {
      const details = h.closest('.timeline-content').querySelector('details');
      if (details) details.open = !details.open;
    });
  });
});
