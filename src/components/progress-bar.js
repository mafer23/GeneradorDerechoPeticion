/**
 * Progress bar component for the wizard flow.
 */

const STEP_LABELS = [
  'Datos',
  'EPS',
  'Problema',
  'Descripción',
  'Detalles',
  'Vista previa',
  'Descarga',
];

/**
 * Render progress bar
 * @param {number} currentStep - Current step (1-based)
 * @param {number} totalSteps - Total steps
 * @returns {string} HTML
 */
export function renderProgressBar(currentStep, totalSteps = 7) {
  const percent = ((currentStep - 1) / (totalSteps - 1)) * 100;
  const label = STEP_LABELS[currentStep - 1] || '';

  return `
    <div class="progress-container" id="progress-bar">
      <div class="progress-bar-wrapper">
        <div class="progress-steps-label">
          <span>Paso ${currentStep} de ${totalSteps}: ${label}</span>
          <span>${Math.round(percent)}%</span>
        </div>
        <div class="progress-bar-track">
          <div class="progress-bar-fill" style="width: ${percent}%"></div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Update progress bar fill without re-rendering
 */
export function updateProgressBar(currentStep, totalSteps = 7) {
  const percent = ((currentStep - 1) / (totalSteps - 1)) * 100;
  const label = STEP_LABELS[currentStep - 1] || '';

  const fill = document.querySelector('.progress-bar-fill');
  const labelEl = document.querySelector('.progress-steps-label');

  if (fill) fill.style.width = `${percent}%`;
  if (labelEl) {
    labelEl.innerHTML = `
      <span>Paso ${currentStep} de ${totalSteps}: ${label}</span>
      <span>${Math.round(percent)}%</span>
    `;
  }
}
