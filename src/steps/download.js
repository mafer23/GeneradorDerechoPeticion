/**
 * Step 7: Download PDF + filing instructions
 */

import { generatePDF } from '../utils/pdf-generator.js';
import { generateDocument } from '../data/legal-template.js';
import { formatDateLong } from '../utils/date-utils.js';

export function renderDownload(formData = {}) {
  const doc = generateDocument(formData);
  const eps = doc.eps;

  return `
    <div class="page-container step-enter">
      <div class="success-banner">
        <div class="success-banner-icon">🎉</div>
        <div class="success-banner-text">
          <h3>¡Tu derecho de petición está listo!</h3>
          <p>Descargá el PDF y seguí las instrucciones para radicarlo ante ${eps.name}.</p>
        </div>
      </div>

      <div class="text-center mb-6">
        <button class="btn btn-primary btn-lg" id="btn-download">
          <span class="btn-icon">📥</span>
          Descargar PDF
        </button>
      </div>

      <div class="result-section">
        <h3 class="step-title" style="font-size: 1.25rem;">Instrucciones de radicación</h3>

        <div class="result-card">
          <div class="result-card-title">
            <span>📍</span> Cómo radicar ante ${eps.name}
          </div>
          <div class="result-card-content">
            <p>${eps.instructions}</p>
            ${eps.pqrsUrl ? `
              <p style="margin-top: 8px;">
                <strong>Portal PQRS:</strong> 
                <a href="${eps.pqrsUrl}" target="_blank" rel="noopener">${eps.pqrsUrl}</a>
              </p>
            ` : ''}
            ${eps.pqrsEmail ? `
              <p style="margin-top: 4px;">
                <strong>Email:</strong> 
                <a href="mailto:${eps.pqrsEmail}">${eps.pqrsEmail}</a>
              </p>
            ` : ''}
            ${eps.phone ? `
              <p style="margin-top: 4px;">
                <strong>Teléfono:</strong> ${eps.phone}
              </p>
            ` : ''}
          </div>
        </div>

        <div class="result-card">
          <div class="result-card-title">
            <span>⏰</span> Plazo de respuesta
          </div>
          <div class="result-card-content">
            <p>
              La EPS tiene <strong>15 días hábiles</strong> para darte una respuesta de fondo 
              (Art. 14, Ley 1755 de 2015).
            </p>
            <div class="deadline-highlight">
              <span>📅</span>
              Fecha límite estimada: <strong>${doc.deadline.date}</strong>
            </div>
            <p style="margin-top: 8px; font-size: 12px;">
              Si no te responden o la respuesta no es de fondo, podés interponer una 
              <strong>acción de tutela</strong> por violación al derecho de petición.
            </p>
          </div>
        </div>

        <div class="result-card">
          <div class="result-card-title">
            <span>✅</span> Tips importantes
          </div>
          <div class="result-card-content">
            <ul style="list-style: none; padding: 0;">
              <li style="padding: 4px 0;">📋 <strong>Guardá el comprobante</strong> — Siempre pedí un sello de recibido con fecha y número de radicado</li>
              <li style="padding: 4px 0;">📧 <strong>Si lo enviás por email</strong> — Guardá el correo enviado como prueba y pedí confirmación de recibo</li>
              <li style="padding: 4px 0;">📎 <strong>Adjuntá soportes</strong> — Orden médica, fórmula, historia clínica (lo que aplique)</li>
              <li style="padding: 4px 0;">🔔 <strong>Hacé seguimiento</strong> — Si no te responden en el plazo, consultá a la Supersalud: <strong>01 8000 513 700</strong></li>
            </ul>
          </div>
        </div>

        <div class="result-card">
          <div class="result-card-title">
            <span>🆘</span> ¿No te respondieron?
          </div>
          <div class="result-card-content">
            <p>Si la EPS no responde o la respuesta no resuelve tu solicitud:</p>
            <ol style="padding-left: 20px; margin-top: 8px;">
              <li style="padding: 4px 0;">Presentá queja ante la <strong>Superintendencia Nacional de Salud</strong></li>
              <li style="padding: 4px 0;">Portal: <a href="https://superargo.supersalud.gov.co" target="_blank" rel="noopener">superargo.supersalud.gov.co</a></li>
              <li style="padding: 4px 0;">Línea gratuita: <strong>01 8000 513 700</strong></li>
              <li style="padding: 4px 0;">Considerá presentar una <strong>acción de tutela</strong> — es gratuita y no necesitás abogado</li>
            </ol>
          </div>
        </div>
      </div>

      <div class="text-center mt-8">
        <button class="btn btn-secondary" id="btn-new">
          Generar otro derecho de petición
        </button>
      </div>

      <div class="page-footer">
        <p class="footer-disclaimer">
          ⚖️ Este servicio genera documentos estandarizados basados en información pública 
          y la Ley 1755 de 2015. No constituye asesoría legal individualizada. 
          Para situaciones complejas, consulte con un abogado.
        </p>
        <p class="footer-brand">
          PeticiónYA — Tus derechos, sin complicaciones.
        </p>
      </div>
    </div>
  `;
}

export function initDownload(formData, onRestart) {
  // Download button
  document.getElementById('btn-download').addEventListener('click', () => {
    try {
      generatePDF(formData);
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Hubo un error al generar el PDF. Por favor intentá de nuevo.');
    }
  });

  // New petition button
  document.getElementById('btn-new').addEventListener('click', onRestart);
}
