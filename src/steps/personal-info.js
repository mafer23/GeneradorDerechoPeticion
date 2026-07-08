/**
 * Step 1: Personal information
 */

import { validateForm } from '../utils/validation.js';

const VALIDATION_RULES = {
  nombre: ['nombre'],
  cedula: ['cedula'],
  ciudad: ['required'],
  direccion: ['required'],
};

export function renderPersonalInfo(formData = {}) {
  return `
    <div class="page-container step-enter">
      <h2 class="step-title">Tus datos personales</h2>
      <p class="step-subtitle">
        Esta información aparecerá en el documento legal. Asegurate de que sea correcta.
      </p>

      <form id="form-personal" novalidate>
        <div class="form-group">
          <label class="form-label" for="input-nombre">
            Nombre completo <span class="required">*</span>
          </label>
          <input
            type="text"
            id="input-nombre"
            class="form-input"
            placeholder="Ej: María Camila Rodríguez López"
            value="${formData.nombre || ''}"
            autocomplete="name"
          />
          <div id="error-nombre" class="form-error-message hidden"></div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="input-cedula">
              Cédula de ciudadanía <span class="required">*</span>
            </label>
            <input
              type="text"
              id="input-cedula"
              class="form-input"
              placeholder="Ej: 1020345678"
              value="${formData.cedula || ''}"
              inputmode="numeric"
            />
            <div id="error-cedula" class="form-error-message hidden"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="input-ciudad">
              Ciudad <span class="required">*</span>
            </label>
            <input
              type="text"
              id="input-ciudad"
              class="form-input"
              placeholder="Ej: Bogotá D.C."
              value="${formData.ciudad || ''}"
            />
            <div id="error-ciudad" class="form-error-message hidden"></div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="input-direccion">
            Dirección de residencia <span class="required">*</span>
          </label>
          <input
            type="text"
            id="input-direccion"
            class="form-input"
            placeholder="Ej: Calle 45 #12-34, Barrio Los Rosales"
            value="${formData.direccion || ''}"
            autocomplete="street-address"
          />
          <div id="error-direccion" class="form-error-message hidden"></div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="input-email">
              Correo electrónico
            </label>
            <input
              type="email"
              id="input-email"
              class="form-input"
              placeholder="Ej: maria@correo.com"
              value="${formData.email || ''}"
              autocomplete="email"
            />
            <div id="error-email" class="form-error-message hidden"></div>
            <span class="form-hint">Para recibir la respuesta de la EPS</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="input-telefono">
              Teléfono
            </label>
            <input
              type="tel"
              id="input-telefono"
              class="form-input"
              placeholder="Ej: 3101234567"
              value="${formData.telefono || ''}"
              autocomplete="tel"
              inputmode="tel"
            />
            <div id="error-telefono" class="form-error-message hidden"></div>
          </div>
        </div>

        <div class="btn-group">
          <button type="button" class="btn btn-secondary" id="btn-back">
            ← Volver
          </button>
          <button type="submit" class="btn btn-primary" id="btn-next">
            Continuar →
          </button>
        </div>
      </form>
    </div>
  `;
}

export function initPersonalInfo(onNext, onBack) {
  const form = document.getElementById('form-personal');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = {
      nombre: document.getElementById('input-nombre').value.trim(),
      cedula: document.getElementById('input-cedula').value.trim(),
      ciudad: document.getElementById('input-ciudad').value.trim(),
      direccion: document.getElementById('input-direccion').value.trim(),
      email: document.getElementById('input-email').value.trim(),
      telefono: document.getElementById('input-telefono').value.trim(),
    };

    // Validate
    const { isValid, errors } = validateForm(data, VALIDATION_RULES);

    // Also validate optional fields with their rules
    if (data.email) {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(data.email)) {
        errors.email = 'Ingrese un correo electrónico válido';
      }
    }

    // Clear previous errors
    ['nombre', 'cedula', 'ciudad', 'direccion', 'email', 'telefono'].forEach(field => {
      const errorEl = document.getElementById(`error-${field}`);
      const inputEl = document.getElementById(`input-${field}`);
      if (errorEl) errorEl.classList.add('hidden');
      if (inputEl) inputEl.classList.remove('form-input-error');
    });

    // Show errors
    if (!isValid || Object.keys(errors).length > 0) {
      for (const [field, msg] of Object.entries(errors)) {
        const errorEl = document.getElementById(`error-${field}`);
        const inputEl = document.getElementById(`input-${field}`);
        if (errorEl) {
          errorEl.textContent = `⚠ ${msg}`;
          errorEl.classList.remove('hidden');
        }
        if (inputEl) inputEl.classList.add('form-input-error');
      }
      return;
    }

    onNext(data);
  });

  document.getElementById('btn-back').addEventListener('click', onBack);
}
