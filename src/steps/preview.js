/**
 * Step 6: Document preview
 */

import { generateDocumentText } from '../data/legal-template.js';

export function renderPreview(formData = {}) {
  const documentText = generateDocumentText(formData);

  return `
    <div class="page-container step-enter">
      <h2 class="step-title">Vista previa de tu documento</h2>
      <p class="step-subtitle">
        Revisá que toda la información esté correcta antes de generar el PDF. 
        Si algo está mal, volvé atrás y corregilo.
      </p>

      <div class="document-preview" id="document-preview">
${documentText}
      </div>

      <div class="btn-group">
        <button type="button" class="btn btn-secondary" id="btn-back">
          ← Corregir algo
        </button>
        <button type="button" class="btn btn-primary" id="btn-next">
          ✅ Todo está bien — Descargar PDF
        </button>
      </div>
    </div>
  `;
}

export function initPreview(onNext, onBack) {
  document.getElementById('btn-next').addEventListener('click', onNext);
  document.getElementById('btn-back').addEventListener('click', onBack);
}
