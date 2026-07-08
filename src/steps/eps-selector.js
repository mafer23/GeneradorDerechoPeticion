/**
 * Step 2: EPS selector
 */

import { EPS_LIST } from '../data/eps-data.js';

export function renderEpsSelector(formData = {}) {
  const epsCards = EPS_LIST.map((eps, index) => {
    const isSelected = formData.epsId === eps.id;
    return `
      <div
        class="glass-card glass-card-selectable stagger-item ${isSelected ? 'glass-card-selected' : ''}"
        data-eps-id="${eps.id}"
        role="radio"
        aria-checked="${isSelected}"
        tabindex="0"
      >
        <div class="card-label">${eps.name}</div>
        ${eps.phone ? `<div class="card-description">📞 ${eps.phone}</div>` : ''}
      </div>
    `;
  }).join('');

  return `
    <div class="page-container step-enter">
      <h2 class="step-title">¿Cuál es tu EPS?</h2>
      <p class="step-subtitle">
        Seleccioná tu EPS para que el documento vaya dirigido correctamente 
        y te demos las instrucciones de radicación específicas.
      </p>

      <div class="cards-grid cards-grid-2" id="eps-grid">
        ${epsCards}
      </div>

      <div id="error-eps" class="form-error-message hidden mt-4"></div>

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

export function initEpsSelector(onNext, onBack, formData) {
  let selectedEps = formData.epsId || null;

  const grid = document.getElementById('eps-grid');
  const errorEl = document.getElementById('error-eps');

  // Card selection
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-eps-id]');
    if (!card) return;

    // Deselect all
    grid.querySelectorAll('.glass-card').forEach(c => {
      c.classList.remove('glass-card-selected');
      c.setAttribute('aria-checked', 'false');
    });

    // Select clicked
    card.classList.add('glass-card-selected');
    card.setAttribute('aria-checked', 'true');
    selectedEps = card.dataset.epsId;

    // Clear error
    errorEl.classList.add('hidden');
  });

  // Keyboard support
  grid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.target.click();
    }
  });

  // Next
  document.getElementById('btn-next').addEventListener('click', () => {
    if (!selectedEps) {
      errorEl.textContent = '⚠ Seleccioná tu EPS para continuar';
      errorEl.classList.remove('hidden');
      return;
    }

    const eps = EPS_LIST.find(e => e.id === selectedEps);
    onNext({ epsId: selectedEps, epsName: eps?.name || '' });
  });

  document.getElementById('btn-back').addEventListener('click', onBack);
}
