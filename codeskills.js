// js/skills.js
document.addEventListener('DOMContentLoaded', () => {
  const skills = Array.from(document.querySelectorAll('.skill'));
  if (!skills.length) return;

  const animateSkill = (el) => {
    const percent = parseInt(el.getAttribute('data-percent') || '0', 10);
    const fill = el.querySelector('.skill-fill');
    if (fill) {
      // small timeout for nicer stagger
      setTimeout(() => { fill.style.width = percent + '%'; }, 120);
    }
  };

  // IntersectionObserver for performance
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkill(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  skills.forEach(s => obs.observe(s));
});
