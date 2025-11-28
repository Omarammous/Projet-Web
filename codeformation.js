// js/formation.js
document.addEventListener('DOMContentLoaded', () => {
  const filterBtn = document.getElementById('filterCore');
  const showAllBtn = document.getElementById('showAll');
  const grid = document.getElementById('modulesGrid');

  function showOnlyCore() {
    const cards = grid.querySelectorAll('.card');
    cards.forEach(c => {
      const isCore = c.getAttribute('data-core') === 'true';
      if (!isCore) c.style.display = 'none';
      else c.style.display = '';
    });
    filterBtn.textContent = 'Matières solides (filtrées)';
    filterBtn.disabled = true;
  }

  function showAll() {
    const cards = grid.querySelectorAll('.card');
    cards.forEach(c => c.style.display = '');
    filterBtn.textContent = 'Matières solides';
    filterBtn.disabled = false;
  }

  if (filterBtn) filterBtn.addEventListener('click', showOnlyCore);
  if (showAllBtn) showAllBtn.addEventListener('click', showAll);

  // keyboard accessibility: Enter on filter
  [filterBtn, showAllBtn].forEach(b => {
    if (!b) return;
    b.addEventListener('keyup', (e) => { if (e.key === 'Enter') b.click(); });
  });

  // optional: highlight core cards visually
  const cards = grid.querySelectorAll('.card');
  cards.forEach(c => {
    if (c.getAttribute('data-core') === 'true') {
      c.classList.add('core-card');
    }
  });
});
