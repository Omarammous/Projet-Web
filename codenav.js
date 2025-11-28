// js/nav.js (simple)
document.addEventListener('DOMContentLoaded', () => {
  const ham = document.querySelector('.hamburger');
  const nav = document.getElementById('main-nav');
  if (ham && nav) {
    ham.addEventListener('click', () => {
      const expanded = ham.getAttribute('aria-expanded') === 'true';
      ham.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      nav.classList.toggle('open');
    });
  }

  // dark mode toggle
  const darkToggle = document.getElementById('darkToggle');
  const root = document.documentElement;
  const DM_KEY = 'prefers-dark';
  function applyDark(pref) {
    if (pref) root.classList.add('dark'); else root.classList.remove('dark');
  }
  applyDark(localStorage.getItem(DM_KEY) === '1');
  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      const isDark = root.classList.toggle('dark');
      localStorage.setItem(DM_KEY, isDark ? '1' : '0');
    });
  }
});