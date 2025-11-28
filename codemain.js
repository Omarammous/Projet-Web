// js/main.js
document.addEventListener('DOMContentLoaded', () => {
  /* ========== Portfolio dynamic fetch & render ========== */
  async function loadProjects() {
    try {
      const res = await fetch('data/projects.json');
      if (!res.ok) throw new Error('projects fetch failed');
      const projects = await res.json();
      renderProjects(projects);
    } catch (e) {
      console.warn('Could not load projects.json', e);
      // fallback: show a placeholder
      const grid = document.getElementById('portfolioGrid');
      if (grid) grid.innerHTML = '<p>No projects available.</p>';
    }
  }

  function renderProjects(projects) {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;
    grid.innerHTML = '';
    projects.forEach(p => {
      const fig = document.createElement('figure');
      fig.className = 'project-card';
      fig.innerHTML = `
        <img src="${p.img}" alt="${escapeHtml(p.title)}" loading="lazy">
        <figcaption>
          <h4>${escapeHtml(p.title)}</h4>
          <p class="meta">${escapeHtml(p.short)}</p>
          <div style="margin-top:10px">
            ${p.tags.map(t => `<span class="tag" style="margin-right:6px">${escapeHtml(t)}</span>`).join('')}
          </div>
          <div style="margin-top:12px">
            <a class="button-ghost" href="${p.link}" ${p.link===' #' ? '' : 'target="_blank"'}>Voir</a>
          </div>
        </figcaption>
      `;
      grid.appendChild(fig);
    });
  }

  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]); }

  /* ========== Scroll reveal for [data-animate] elements ========== */
  const animateEls = document.querySelectorAll('[data-animate]');
  if ('IntersectionObserver' in window && animateEls.length) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    animateEls.forEach(el => obs.observe(el));
  } else {
    // fallback: show all
    animateEls.forEach(el => el.classList.add('visible'));
  }

  /* ========== Contact form validation & send (progressive) ========== */
  const contactForm = document.querySelector('form#contactForm') || document.querySelector('form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]') || contactForm.querySelector('button');
      if (submitBtn) submitBtn.disabled = true;

      // simple validation
      const name = contactForm.querySelector('[name="name"]')?.value?.trim() || '';
      const email = contactForm.querySelector('[name="email"]')?.value?.trim() || '';
      const message = contactForm.querySelector('[name="message"]')?.value?.trim() || '';
      const statusEl = contactForm.querySelector('#contactStatus') || null;

      if (!name || !email || !message) {
        if (statusEl) { statusEl.style.color = 'crimson'; statusEl.textContent = 'Remplis tous les champs.'; }
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      // Try to send via Formspree if FORM_ID is set on form action; otherwise fallback to localStorage
      const action = contactForm.getAttribute('action');
      if (action && action.includes('formspree')) {
        try {
          const formData = new FormData(contactForm);
          const resp = await fetch(action, { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } });
          if (!resp.ok) throw new Error('send failed');
          if (statusEl) { statusEl.style.color = 'green'; statusEl.textContent = 'Message envoyé — merci !'; }
          contactForm.reset();
        } catch (err) {
          if (statusEl) { statusEl.style.color = 'crimson'; statusEl.textContent = 'Erreur envoi. Essaie plus tard.'; }
        } finally { if (submitBtn) submitBtn.disabled = false; }
      } else {
        // fallback: save to localStorage
        try {
          const key = 'contact_messages_v1';
          const arr = JSON.parse(localStorage.getItem(key) || '[]');
          arr.push({ name, email, message, date: new Date().toISOString() });
          localStorage.setItem(key, JSON.stringify(arr));
          if (statusEl) { statusEl.style.color = 'green'; statusEl.textContent = 'Message stocké localement (démo).'; }
          contactForm.reset();
        } catch (err) {
          if (statusEl) { statusEl.style.color = 'crimson'; statusEl.textContent = 'Impossible de stocker le message.'; }
        } finally { if (submitBtn) submitBtn.disabled = false; }
      }
    });
  }

  /* ========== Dark mode toggle (persist in localStorage) ========== */
  const darkToggle = document.getElementById('darkToggle');
  const root = document.documentElement;
  const DM_KEY = 'prefers-dark';
  function applyDark(pref) {
    if (pref) root.classList.add('dark');
    else root.classList.remove('dark');
  }
  // init from storage
  applyDark(localStorage.getItem(DM_KEY) === '1');
  // click handler
  if (darkToggle) darkToggle.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    localStorage.setItem(DM_KEY, isDark ? '1' : '0');
  });

  /* ========== Init calls ========== */
  loadProjects();
});
