/**
 * Legal document template generator.
 * Based on Art. 16, Ley 1755 de 2015 — mandatory requirements.
 */

import { getEpsById } from './eps-data.js';
import { getProblemTypeById } from './problem-types.js';
import { formatDateLong, calculateDeadline } from '../utils/date-utils.js';

/**
 * Generate full legal document text from user data.
 * @param {Object} formData - All collected form data
 * @returns {Object} - { header, hechos, peticiones, fundamentos, notificaciones, firma, deadline }
 */
export function generateDocument(formData) {
  const eps = getEpsById(formData.epsId);
  const problemType = getProblemTypeById(formData.problemTypeId);
  const today = new Date();
  const city = formData.ciudad || 'Bogotá D.C.';

  // Build the data object for template generators
  const templateData = {
    epsName: eps.name,
    fechaSolicitud: formData.fechaSolicitud ? formatDateLong(new Date(formData.fechaSolicitud)) : '',
    medicoTratante: formData.medicoTratante || '',
    tieneOrden: formData.tieneOrden || 'no',
    respuestaEps: formData.descripcion || '',
    numeroAutorizacion: formData.numeroAutorizacion || '',
    // Type-specific fields
    tipoCita: formData.tipoCita || '',
    medicamentos: formData.medicamentos || '',
    procedimiento: formData.procedimiento || '',
    examenes: formData.examenes || '',
    diasEspera: formData.fechaSolicitud ? calculateDaysElapsed(formData.fechaSolicitud) : '',
  };

  // Use Ollama facts if available, otherwise fallback to template generator
  const hechos = formData.hechosIA && formData.hechosIA.length > 0 
    ? formData.hechosIA 
    : problemType.generateHechos(templateData);
    
  const peticiones = problemType.generatePeticiones(templateData);

  // Standard legal foundations + type-specific ones
  const fundamentos = [
    'Artículo 23 de la Constitución Política de Colombia (Derecho de Petición)',
    'Ley 1755 de 2015 (Regulación del Derecho de Petición)',
    ...problemType.leyes,
  ];

  // Calculate response deadline
  const deadline = calculateDeadline(today, 15);

  return {
    header: {
      city,
      date: formatDateLong(today),
      epsName: eps.name,
    },
    personalInfo: {
      nombre: formData.nombre,
      cedula: formData.cedula,
      tipoAfiliacion: formData.tipoAfiliacion || 'afiliado(a)',
    },
    hechos,
    peticiones,
    fundamentos,
    notificaciones: {
      direccion: formData.direccion || '',
      email: formData.email || '',
      telefono: formData.telefono || '',
    },
    firma: {
      nombre: formData.nombre,
      cedula: formData.cedula,
    },
    deadline: {
      date: formatDateLong(deadline),
      businessDays: 15,
    },
    eps,
  };
}

/**
 * Generate the full text representation of the document (for preview)
 */
export function generateDocumentText(formData) {
  const doc = generateDocument(formData);

  const lines = [];

  // Header
  lines.push(`${doc.header.city}, ${doc.header.date}`);
  lines.push('');
  lines.push('Señores');
  lines.push(doc.header.epsName.toUpperCase());
  lines.push('Departamento de Atención al Usuario');
  lines.push(doc.header.city);
  lines.push('');
  lines.push('Referencia: DERECHO DE PETICIÓN — Artículo 23 de la Constitución Política de Colombia / Ley 1755 de 2015');
  lines.push('');

  // Identification
  lines.push(`Yo, ${doc.personalInfo.nombre}, identificado(a) con Cédula de Ciudadanía No. ${doc.personalInfo.cedula}, en mi calidad de ${doc.personalInfo.tipoAfiliacion} a ${doc.header.epsName}, de manera respetuosa presento ante ustedes DERECHO DE PETICIÓN, con fundamento en el artículo 23 de la Constitución Política de Colombia y la Ley 1755 de 2015, basado en los siguientes:`);
  lines.push('');

  // Hechos
  lines.push('HECHOS:');
  lines.push('');
  doc.hechos.forEach((hecho, i) => {
    lines.push(`${i + 1}. ${hecho}`);
    lines.push('');
  });

  // Peticiones
  lines.push('PETICIONES:');
  lines.push('');
  lines.push('Con fundamento en los hechos narrados, de manera respetuosa solicito:');
  lines.push('');
  doc.peticiones.forEach((peticion, i) => {
    lines.push(`${i + 1}. ${peticion}`);
    lines.push('');
  });

  // Fundamentos
  lines.push('FUNDAMENTOS JURÍDICOS:');
  lines.push('');
  doc.fundamentos.forEach((fundamento) => {
    lines.push(`• ${fundamento}`);
  });
  lines.push('');

  // Legal reminder
  lines.push('De conformidad con el artículo 14 de la Ley 1755 de 2015, la presente petición deberá ser resuelta dentro de los QUINCE (15) DÍAS HÁBILES siguientes a su recepción. El incumplimiento de este término constituye causal de sanción disciplinaria conforme al artículo 31 de la misma ley.');
  lines.push('');

  // Notificaciones
  lines.push('NOTIFICACIONES:');
  lines.push('');
  if (doc.notificaciones.direccion) {
    lines.push(`Dirección: ${doc.notificaciones.direccion}`);
  }
  if (doc.notificaciones.email) {
    lines.push(`Correo electrónico: ${doc.notificaciones.email}`);
  }
  if (doc.notificaciones.telefono) {
    lines.push(`Teléfono: ${doc.notificaciones.telefono}`);
  }
  lines.push('');

  // Firma
  lines.push('Atentamente,');
  lines.push('');
  lines.push('');
  lines.push('_________________________________');
  lines.push(doc.firma.nombre.toUpperCase());
  lines.push(`C.C. ${doc.firma.cedula}`);

  return lines.join('\n');
}

/**
 * Calculate days elapsed since a date string
 */
function calculateDaysElapsed(dateString) {
  const start = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
  if (diff <= 0) return '';
  return `${diff} días`;
}
