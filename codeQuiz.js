// js/quiz.js
document.addEventListener('DOMContentLoaded', () => {
  // --- Config : définit ici les bonnes réponses ---
  const correctAnswers = {
    q1: 'b',  // Python
    q2: 'a',  // HTTPS
    q3: 'c',  // Enregistrement (tuple)
    q4: 'b',  // <main>
    q5: 'a',  // Git
    q6: 'b',  // JSON
    q7: 'a',  // Test set
    q8: 'a',  // required
    q9: 'a',  // addEventListener()
    q10: 'b'  // Hadoop
  };

  // --- DOM references ---
  const questions = Array.from(document.querySelectorAll('.question'));
  const total = questions.length;
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  const resultEl = document.getElementById('result');

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitQuiz');
  const resetBtn = document.getElementById('resetQuiz');
  const navList = document.getElementById('navList');

  // Track answered questions by name (q1, q2, ...)
  const answered = new Set();

  // Current focused index for Prev/Next navigation
  let currentIndex = 0;

  // --- Helpers ---
  function updateProgressUI() {
    const answeredCount = answered.size;
    const pct = Math.round((answeredCount / total) * 100);
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressText) progressText.textContent = `Répondu ${answeredCount} / ${total}`;
  }

  function markSelectedVisual(input) {
    // remove selected from sibling labels inside the same question
    const q = input.closest('.question');
    if (!q) return;
    const labels = Array.from(q.querySelectorAll('.answer'));
    labels.forEach(l => l.classList.remove('selected'));
    // try to find the label that contains this input
    const parentLabel = input.closest('label') || input.parentElement;
    if (parentLabel && parentLabel.classList) parentLabel.classList.add('selected');
  }

  function computeScore() {
    let correct = 0;
    Object.keys(correctAnswers).forEach(qname => {
      const input = document.querySelector(`input[name="${qname}"]:checked`);
      if (input && input.value === correctAnswers[qname]) correct++;
    });
    return { correct, total };
  }

  function lockQuiz() {
    // disable all inputs
    const inputs = document.querySelectorAll('input[type="radio"]');
    inputs.forEach(i => { i.disabled = true; });
    // disable buttons except reset
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;
    if (submitBtn) submitBtn.disabled = true;
  }

  function resetQuiz() {
    // uncheck, enable
    const inputs = document.querySelectorAll('input[type="radio"]');
    inputs.forEach(i => { i.checked = false; i.disabled = false; });
    // remove visual selected classes
    document.querySelectorAll('.answer.selected').forEach(el => el.classList.remove('selected'));
    // reset tracking
    answered.clear();
    updateProgressUI();
    resultEl.style.display = 'none';
    resultEl.textContent = '';
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = false;
    if (submitBtn) submitBtn.disabled = false;
    // focus first question
    currentIndex = 0;
    scrollToQuestion(currentIndex);
  }

  function scrollToQuestion(index) {
    const q = questions[index];
    if (!q) return;
    q.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // add an aria focus for keyboard users
    q.focus({ preventScroll: true });
    // update progressText to show current question index as well
    if (progressText) progressText.textContent = `Question ${index + 1} / ${total} — Répondu ${answered.size} / ${total}`;
  }

  // Build navList (buttons to jump to specific questions)
  if (navList) {
    navList.innerHTML = '';
    questions.forEach((q, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'button-ghost';
      btn.textContent = (i + 1);
      btn.setAttribute('aria-label', `Aller à la question ${i + 1}`);
      btn.addEventListener('click', () => {
        currentIndex = i;
        scrollToQuestion(currentIndex);
      });
      navList.appendChild(btn);
    });
  }

  // --- Events for each radio input ---
  document.querySelectorAll('input[type="radio"]').forEach(input => {
    input.addEventListener('change', (e) => {
      const name = input.name; // e.g., "q1"
      if (name) answered.add(name);
      markSelectedVisual(input);
      updateProgressUI();
    });

    // Make parent label clickable/selectable by keyboard (Enter / Space)
    const parentLabel = input.closest('label');
    if (parentLabel) {
      parentLabel.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          input.checked = true;
          input.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    }
  });

  // Prev / Next navigation
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        scrollToQuestion(currentIndex);
      }
      prevBtn.disabled = (currentIndex === 0);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentIndex < total - 1) {
        currentIndex++;
        scrollToQuestion(currentIndex);
      }
      if (prevBtn) prevBtn.disabled = (currentIndex === 0);
    });
  }

  // Submit -> calculate score and show it
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      // ensure at least one answer given?
      if (answered.size === 0) {
        resultEl.style.display = 'block';
        resultEl.style.color = 'crimson';
        resultEl.textContent = 'Tu n\'as répondu à aucune question. Choisis au moins une réponse.';
        return;
      }

      const { correct, total: tot } = computeScore();
      const percent = Math.round((correct / tot) * 100);

      // Show result
      resultEl.style.display = 'block';
      resultEl.style.color = ''; // reset color
      resultEl.innerHTML = `<strong>Score :</strong> ${correct} / ${tot} (${percent}%)`;

      // Option: give simple feedback
      if (percent === 100) {
        resultEl.innerHTML += ` — Excellent ! 🎉`;
      } else if (percent >= 70) {
        resultEl.innerHTML += ` — Bon travail 👍`;
      } else {
        resultEl.innerHTML += ` — Tu peux revoir certaines notions.`;
      }

      // lock quiz to prevent changes (but keep reset possible)
      lockQuiz();
      updateProgressUI();
    });
  }

  // Reset -> clear everything
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (!confirm('Réinitialiser le quiz ? Toutes les réponses seront supprimées.')) return;
      resetQuiz();
    });
  }

  // init UI
  updateProgressUI();
  // initial scroll focus
  scrollToQuestion(0);
});
