/**
 * Step 4: Description — guided description of what happened
 */

import { getProblemTypeById } from '../data/problem-types.js';
import { generateLegalFactsWithOllama } from '../utils/ollama-service.js';

export function renderDescription(formData = {}) {
  const problemType = getProblemTypeById(formData.problemTypeId);
  const guidedQuestionsHtml = problemType
    ? problemType.guidedQuestions.map(q => `<li>${q}</li>`).join('')
    : '';

  // Dynamic label based on problem type
  const specificFieldLabel = getSpecificFieldLabel(formData.problemTypeId);
  const specificFieldPlaceholder = getSpecificFieldPlaceholder(formData.problemTypeId);
  const specificFieldId = getSpecificFieldId(formData.problemTypeId);

  return `
    <div class="page-container step-enter">
      <h2 class="step-title">Contanos qué pasó</h2>
      <p class="step-subtitle">
        Describí tu situación con la mayor claridad posible. 
        Esta información se usará para redactar los hechos del documento.
      </p>

      ${guidedQuestionsHtml ? `
        <div class="guided-questions">
          <div class="guided-questions-title">
            <span>💡</span> Intentá responder estas preguntas en tu descripción:
          </div>
          <ul>${guidedQuestionsHtml}</ul>
        </div>
      ` : ''}

      <form id="form-description" novalidate>
        ${specificFieldLabel ? `
          <div class="form-group">
            <label class="form-label" for="${specificFieldId}">
              ${specificFieldLabel} <span class="required">*</span>
            </label>
            <input
              type="text"
              id="${specificFieldId}"
              class="form-input"
              placeholder="${specificFieldPlaceholder}"
              value="${formData[specificFieldId] || ''}"
            />
            <div id="error-specific" class="form-error-message hidden"></div>
          </div>
        ` : ''}

        <div class="form-group">
          <label class="form-label" for="input-descripcion">
            ¿Qué pasó? <span class="required">*</span>
          </label>
          <textarea
            id="input-descripcion"
            class="form-textarea"
            placeholder="Ej: Fui a mi EPS el 15 de junio a pedir una cita con el cardiólogo porque mi médico general me remitió. Me dijeron que no había agenda disponible y que llamara en 3 meses..."
            rows="6"
          >${formData.descripcion || ''}</textarea>
          <div id="error-descripcion" class="form-error-message hidden"></div>
          <span class="form-hint">Entre más detallado, más fuerte será tu derecho de petición</span>
        </div>

        <div class="form-group">
          <label class="form-label">
            ¿Tenés orden médica o fórmula que respalde tu solicitud?
          </label>
          <div class="radio-group" id="radio-orden">
            <div class="radio-option ${formData.tieneOrden === 'si' ? 'selected' : ''}" data-value="si" role="radio" tabindex="0">
              ✅ Sí, tengo orden/fórmula
            </div>
            <div class="radio-option ${formData.tieneOrden === 'no' ? 'selected' : ''}" data-value="no" role="radio" tabindex="0">
              ❌ No tengo
            </div>
          </div>
          <span class="form-hint">Si la tenés, mencionala en la descripción. Es un soporte importante.</span>
        </div>

        <div class="btn-group">
          <button type="button" class="btn btn-secondary" id="btn-back">
            ← Volver
          </button>
          <button type="submit" class="btn btn-primary" id="btn-next">
            <span class="btn-text">Continuar →</span>
            <div class="generating-spinner hidden" style="width: 20px; height: 20px; border-width: 2px;"></div>
          </button>
        </div>
        
        <div id="ollama-error" class="form-error-message hidden mt-4" style="text-align: center; color: var(--warning);">
          ⚠️ Hubo un problema con la IA local (Ollama). Verificá que esté corriendo y con CORS habilitado. 
          <br>Se usarán los textos automáticos en su lugar.
        </div>
      </form>
    </div>
  `;
}

function getSpecificFieldLabel(problemTypeId) {
  switch (problemTypeId) {
    case 'cita-negada': return '¿Qué tipo de cita necesitás?';
    case 'medicamento-no-entregado': return '¿Qué medicamento(s) te formularon?';
    case 'cirugia-sin-autorizar': return '¿Qué procedimiento o cirugía te ordenaron?';
    case 'examen-sin-agendar': return '¿Qué exámenes te ordenaron?';
    default: return '';
  }
}

function getSpecificFieldPlaceholder(problemTypeId) {
  switch (problemTypeId) {
    case 'cita-negada': return 'Ej: Cita con cardiología, control con endocrinología';
    case 'medicamento-no-entregado': return 'Ej: Metformina 850mg, Losartán 50mg';
    case 'cirugia-sin-autorizar': return 'Ej: Artroscopia de rodilla, resonancia magnética';
    case 'examen-sin-agendar': return 'Ej: Hemograma completo, ecografía abdominal';
    default: return '';
  }
}

function getSpecificFieldId(problemTypeId) {
  switch (problemTypeId) {
    case 'cita-negada': return 'tipoCita';
    case 'medicamento-no-entregado': return 'medicamentos';
    case 'cirugia-sin-autorizar': return 'procedimiento';
    case 'examen-sin-agendar': return 'examenes';
    default: return 'detalle';
  }
}

export function initDescription(onNext, onBack, formData) {
  let tieneOrden = formData.tieneOrden || '';

  // Radio group
  const radioGroup = document.getElementById('radio-orden');
  radioGroup.addEventListener('click', (e) => {
    const option = e.target.closest('.radio-option');
    if (!option) return;

    radioGroup.querySelectorAll('.radio-option').forEach(o => o.classList.remove('selected'));
    option.classList.add('selected');
    tieneOrden = option.dataset.value;
  });

  radioGroup.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.target.click();
    }
  });

  // Form submit
  const form = document.getElementById('form-description');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const specificFieldId = getSpecificFieldId(formData.problemTypeId);
    const specificEl = document.getElementById(specificFieldId);
    const descripcion = document.getElementById('input-descripcion').value.trim();
    const btnNext = document.getElementById('btn-next');
    const btnText = btnNext.querySelector('.btn-text');
    const spinner = btnNext.querySelector('.generating-spinner');
    const ollamaError = document.getElementById('ollama-error');

    // Clear errors
    document.querySelectorAll('.form-error-message').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.form-input, .form-textarea').forEach(el => el.classList.remove('form-input-error'));

    let hasError = false;

    if (specificEl && !specificEl.value.trim()) {
      const errorEl = document.getElementById('error-specific');
      if (errorEl) {
        errorEl.textContent = '⚠ Este campo es obligatorio';
        errorEl.classList.remove('hidden');
      }
      specificEl.classList.add('form-input-error');
      hasError = true;
    }

    if (!descripcion) {
      const errorEl = document.getElementById('error-descripcion');
      errorEl.textContent = '⚠ Describí tu situación para continuar';
      errorEl.classList.remove('hidden');
      document.getElementById('input-descripcion').classList.add('form-input-error');
      hasError = true;
    }

    if (hasError) return;

    const data = {
      descripcion,
      tieneOrden,
    };

    if (specificEl) {
      data[specificFieldId] = specificEl.value.trim();
    }

    // Connect to Ollama
    try {
      btnNext.disabled = true;
      btnText.textContent = 'Redactando con IA...';
      spinner.classList.remove('hidden');
      ollamaError.classList.add('hidden');

      const contextData = {
        epsName: formData.epsName,
        specificRequest: specificEl ? specificEl.value.trim() : null,
        tieneOrden: tieneOrden,
      };

      const hechosIA = await generateLegalFactsWithOllama(descripcion, contextData);
      data.hechosIA = hechosIA; // Store generated facts
      
      onNext(data);
    } catch (err) {
      console.error(err);
      // Fallback: Continue without IA if it fails
      ollamaError.classList.remove('hidden');
      
      setTimeout(() => {
        onNext(data);
      }, 3000);
    } finally {
      if (!ollamaError.classList.contains('hidden')) {
        btnNext.disabled = false;
        btnText.textContent = 'Continuar →';
        spinner.classList.add('hidden');
      }
    }
  });

  document.getElementById('btn-back').addEventListener('click', onBack);
}
