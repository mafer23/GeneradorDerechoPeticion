/**
 * Step 3: Problem type selector
 */

import { PROBLEM_TYPES } from '../data/problem-types.js';

export function renderProblemType(formData = {}) {
  const cards = PROBLEM_TYPES.map((pt) => {
    const isSelected = formData.problemTypeId === pt.id;
    return `
      <div
        class="glass-card glass-card-selectable stagger-item ${isSelected ? 'glass-card-selected' : ''}"
        data-problem-id="${pt.id}"
        role="radio"
        aria-checked="${isSelected}"
        tabindex="0"
      >
        <div class="card-icon">${pt.icon}</div>
        <div class="card-label">${pt.label}</div>
        <div class="card-description">${pt.description}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="page-container step-enter">
      <h2 class="step-title">¿Qué te pasó?</h2>
      <p class="step-subtitle">
        Seleccioná el tipo de problema que tenés con tu EPS. 
        Esto nos permite generar el documento con los argumentos legales correctos.
      </p>

      <div class="cards-grid cards-grid-2" id="problem-grid">
        ${cards}
      </div>

      <div id="error-problem" class="form-error-message hidden mt-4"></div>

      <div class="btn-group">
        <button type="button" class="btn btn-secondary" id="btn-back">
          ← Volver
        </button>
        <button type="button" class="btn btn-primary" id="btn-next">
          Continuar →
        </button>
      </div>
    </div>
  `;
}

export function initProblemType(onNext, onBack, formData) {
  let selectedProblem = formData.problemTypeId || null;

  const grid = document.getElementById('problem-grid');
  const errorEl = document.getElementById('error-problem');

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-problem-id]');
    if (!card) return;

    grid.querySelectorAll('.glass-card').forEach(c => {
      c.classList.remove('glass-card-selected');
      c.setAttribute('aria-checked', 'false');
    });

    card.classList.add('glass-card-selected');
    card.setAttribute('aria-checked', 'true');
    selectedProblem = card.dataset.problemId;
    errorEl.classList.add('hidden');
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.target.click();
    }
  });

  document.getElementById('btn-next').addEventListener('click', () => {
    if (!selectedProblem) {
      errorEl.textContent = '⚠ Seleccioná el tipo de problema para continuar';
      errorEl.classList.remove('hidden');
      return;
    }

    onNext({ problemTypeId: selectedProblem });
  });

  document.getElementById('btn-back').addEventListener('click', onBack);
}
