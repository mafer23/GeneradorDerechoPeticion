/**
 * Step 5: Additional details
 */

export function renderDetails(formData = {}) {
  const today = new Date().toISOString().split('T')[0];

  return `
    <div class="page-container step-enter">
      <h2 class="step-title">Algunos detalles más</h2>
      <p class="step-subtitle">
        Estos datos son opcionales pero fortalecen tu derecho de petición. 
        Completá lo que puedas.
      </p>

      <form id="form-details" novalidate>
        <div class="form-group">
          <label class="form-label" for="input-fecha-solicitud">
            ¿Cuándo hiciste la solicitud original a la EPS?
          </label>
          <input
            type="date"
            id="input-fecha-solicitud"
            class="form-input"
            value="${formData.fechaSolicitud || ''}"
            max="${today}"
          />
          <span class="form-hint">La fecha en que pediste la cita, medicamento o autorización</span>
        </div>

        <div class="form-group">
          <label class="form-label" for="input-medico">
            Nombre del médico tratante
          </label>
          <input
            type="text"
            id="input-medico"
            class="form-input"
            placeholder="Ej: Dr. Juan Carlos Martínez"
            value="${formData.medicoTratante || ''}"
          />
          <span class="form-hint">El médico que hizo la remisión, fórmula u orden</span>
        </div>

        <div class="form-group">
          <label class="form-label" for="input-autorizacion">
            Número de autorización (si lo tenés)
          </label>
          <input
            type="text"
            id="input-autorizacion"
            class="form-input"
            placeholder="Ej: AUT-2026-00345678"
            value="${formData.numeroAutorizacion || ''}"
          />
          <span class="form-hint">Si radicaste una solicitud y te dieron un número de seguimiento</span>
        </div>

        <div class="form-group">
          <label class="form-label" for="input-afiliacion">
            Tipo de afiliación
          </label>
          <select id="input-afiliacion" class="form-select">
            <option value="afiliado(a)" ${formData.tipoAfiliacion === 'afiliado(a)' || !formData.tipoAfiliacion ? 'selected' : ''}>
              Cotizante (afiliado principal)
            </option>
            <option value="beneficiario(a)" ${formData.tipoAfiliacion === 'beneficiario(a)' ? 'selected' : ''}>
              Beneficiario
            </option>
          </select>
        </div>

        <div class="btn-group">
          <button type="button" class="btn btn-secondary" id="btn-back">
            ← Volver
          </button>
          <button type="submit" class="btn btn-primary" id="btn-next">
            Generar documento →
          </button>
        </div>
      </form>
    </div>
  `;
}

export function initDetails(onNext, onBack) {
  const form = document.getElementById('form-details');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = {
      fechaSolicitud: document.getElementById('input-fecha-solicitud').value,
      medicoTratante: document.getElementById('input-medico').value.trim(),
      numeroAutorizacion: document.getElementById('input-autorizacion').value.trim(),
      tipoAfiliacion: document.getElementById('input-afiliacion').value,
    };

    onNext(data);
  });

  document.getElementById('btn-back').addEventListener('click', onBack);
}
