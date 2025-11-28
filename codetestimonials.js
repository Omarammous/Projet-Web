// js/testimonials.js
document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'iit_testimonials_v2';
  const defaultTestimonials = [
    { id:'t1', name:'Dr. Leila Mansour', role:'Encadrante - IIT', message:"L'IIT propose des projets concrets liant IA et agriculture.", date:'2024-11-20' },
    { id:'t2', name:'Sofia K.', role:'Étudiante - Promo 2023', message:"Le PFE m'a permis d'acquérir des compétences pratiques en vision par ordinateur.", date:'2024-06-15' },
    { id:'t3', name:'EMC Group', role:'Partenaire industriel', message:"Collaboration fructueuse avec des étudiants compétents et sérieux.", date:'2024-09-02' }
  ];

  // DOM
  const grid = document.getElementById('testimonialsGrid');
  const form = document.getElementById('testimonialForm');
  const statusEl = document.getElementById('formStatus');
  const exportBtn = document.getElementById('exportBtn');
  const printBtn = document.getElementById('printBtn');
  const clearBtn = document.getElementById('clearLocal');

  // storage helpers
  const read = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch(e) { console.warn(e); return null; }
  };
  const write = (data) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch(e){ console.warn(e); }
  };

  if (!read()) write(defaultTestimonials);

  function createCard(item){
    const card = document.createElement('article');
    card.className = 'testi-card card';
    card.setAttribute('data-id', item.id);

    const head = document.createElement('div');
    head.className = 'testi-head';

    const img = document.createElement('img');
    img.className = 'testi-avatar';
    img.src = item.photo || 'images/avatar.jpg';
    img.alt = `Photo de ${item.name}`;
    img.loading = 'lazy';

    const meta = document.createElement('div');
    meta.className = 'testi-meta';
    const title = document.createElement('h4');
    title.textContent = item.name;
    const role = document.createElement('p');
    role.className = 'meta';
    role.textContent = item.role + (item.date ? ' • ' + new Date(item.date).toLocaleDateString() : '');
    meta.appendChild(title);
    meta.appendChild(role);

    head.appendChild(img);
    head.appendChild(meta);

    const msg = document.createElement('p');
    msg.className = 'testi-message';
    msg.textContent = item.message;

    const actions = document.createElement('div');
    actions.className = 'testi-actions';
    const del = document.createElement('button');
    del.className = 'button-ghost';
    del.textContent = 'Supprimer (local)';
    del.addEventListener('click', () => {
      if (!confirm('Supprimer ce témoignage localement ?')) return;
      deleteById(item.id);
    });
    actions.appendChild(del);

    card.appendChild(head);
    card.appendChild(msg);
    card.appendChild(actions);

    return card;
  }

  function render(){
    const items = read() || [];
    grid.innerHTML = '';
    if (!items.length){
      grid.innerHTML = '<p>Aucun témoignage disponible.</p>';
      return;
    }
    // show newest first
    items.slice().reverse().forEach(i => grid.appendChild(createCard(i)));
  }

  function addItem(obj){
    const items = read() || [];
    items.push(obj);
    write(items);
    render();
  }

  function deleteById(id){
    let items = read() || [];
    items = items.filter(i => i.id !== id);
    write(items);
    render();
  }

  // Form handling
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    const name = form.t_name.value.trim();
    const role = form.t_role.value.trim();
    const message = form.t_message.value.trim();
    const date = form.t_date.value || new Date().toISOString().slice(0,10);

    if (!name || !role || !message){
      statusEl.style.color = 'red';
      statusEl.textContent = 'Merci de remplir tous les champs.';
      return;
    }
    const newItem = { id: 't' + Date.now(), name, role, message, date };
    addItem(newItem);
    form.reset();
    statusEl.style.color = 'green';
    statusEl.textContent = 'Témoignage ajouté (stocké localement).';
  });

  // Clear -> restore defaults
  clearBtn.addEventListener('click', () => {
    if (!confirm('Réinitialiser les témoignages locaux ?')) return;
    write(defaultTestimonials);
    render();
  });

  // Export as text file
  exportBtn.addEventListener('click', () => {
    const items = read() || [];
    if (!items.length){ alert('Aucun témoignage à exporter.'); return; }
    let text = 'Témoignages IIT\\n\\n';
    items.forEach(i => {
      text += `${i.name} (${i.role}) — ${i.date || ''}\\n${i.message}\\n\\n`;
    });
    const blob = new Blob([text], {type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'testimonials_iit.txt';
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  });

  printBtn.addEventListener('click', () => window.print());

  // initial render
  render();
});
