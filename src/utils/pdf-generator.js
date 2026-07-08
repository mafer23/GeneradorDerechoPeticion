/**
 * PDF generator using jsPDF.
 * Generates a legal document with proper formatting for Colombian law.
 */

import { jsPDF } from 'jspdf';
import { generateDocument } from '../data/legal-template.js';

/**
 * Generate and download the petition PDF
 * @param {Object} formData - Complete form data
 */
export function generatePDF(formData) {
  const doc = generateDocument(formData);
  const pdf = new jsPDF({
    orientation: 'p',
    unit: 'mm',
    format: 'letter', // Carta — standard in Colombia
  });

  const margin = 25;
  const pageWidth = 216;
  const contentWidth = pageWidth - margin * 2;
  let y = 30;
  const lineHeight = 6;
  const paragraphSpacing = 4;

  // Helper: add text with auto-wrap and page break
  function addText(text, options = {}) {
    const {
      fontSize = 11,
      fontStyle = 'normal',
      align = 'left',
      indent = 0,
      spacing = paragraphSpacing,
    } = options;

    pdf.setFontSize(fontSize);
    pdf.setFont('helvetica', fontStyle);

    const effectiveWidth = contentWidth - indent;
    const lines = pdf.splitTextToSize(text, effectiveWidth);

    for (const line of lines) {
      if (y > 260) {
        pdf.addPage();
        y = 30;
      }
      if (align === 'center') {
        pdf.text(line, pageWidth / 2, y, { align: 'center' });
      } else {
        pdf.text(line, margin + indent, y);
      }
      y += lineHeight;
    }
    y += spacing;
  }

  function addEmptyLine(count = 1) {
    y += lineHeight * count;
    if (y > 260) {
      pdf.addPage();
      y = 30;
    }
  }

  // === HEADER ===
  addText(`${doc.header.city}, ${doc.header.date}`, { fontStyle: 'normal' });
  addEmptyLine();

  addText('Señores', { fontStyle: 'normal' });
  addText(doc.header.epsName.toUpperCase(), { fontStyle: 'bold', spacing: 0 });
  addText('Departamento de Atención al Usuario', { spacing: 0 });
  addText(doc.header.city);
  addEmptyLine();

  // === REFERENCE ===
  addText('Referencia: DERECHO DE PETICIÓN', { fontStyle: 'bold', spacing: 0 });
  addText('Artículo 23 de la Constitución Política de Colombia / Ley 1755 de 2015', {
    fontSize: 10,
    fontStyle: 'italic',
  });
  addEmptyLine();

  // === BODY: IDENTIFICATION ===
  addText(
    `Yo, ${doc.personalInfo.nombre}, identificado(a) con Cédula de Ciudadanía No. ${doc.personalInfo.cedula}, en mi calidad de ${doc.personalInfo.tipoAfiliacion} a ${doc.header.epsName}, de manera respetuosa presento ante ustedes DERECHO DE PETICIÓN, con fundamento en el artículo 23 de la Constitución Política de Colombia y la Ley 1755 de 2015, basado en los siguientes:`
  );
  addEmptyLine();

  // === HECHOS ===
  addText('HECHOS:', { fontStyle: 'bold' });
  doc.hechos.forEach((hecho, i) => {
    addText(`${i + 1}. ${hecho}`, { indent: 5 });
  });
  addEmptyLine();

  // === PETICIONES ===
  addText('PETICIONES:', { fontStyle: 'bold' });
  addText('Con fundamento en los hechos narrados, de manera respetuosa solicito:');
  doc.peticiones.forEach((peticion, i) => {
    addText(`${i + 1}. ${peticion}`, { indent: 5 });
  });
  addEmptyLine();

  // === FUNDAMENTOS ===
  addText('FUNDAMENTOS JURÍDICOS:', { fontStyle: 'bold' });
  doc.fundamentos.forEach((fundamento) => {
    addText(`• ${fundamento}`, { indent: 5, spacing: 1 });
  });
  addEmptyLine();

  // === LEGAL REMINDER ===
  addText(
    'De conformidad con el artículo 14 de la Ley 1755 de 2015, la presente petición deberá ser resuelta dentro de los QUINCE (15) DÍAS HÁBILES siguientes a su recepción. El incumplimiento de este término constituye causal de sanción disciplinaria conforme al artículo 31 de la misma ley.',
    { fontSize: 10, fontStyle: 'italic' }
  );
  addEmptyLine();

  // === NOTIFICACIONES ===
  addText('NOTIFICACIONES:', { fontStyle: 'bold' });
  if (doc.notificaciones.direccion) {
    addText(`Dirección: ${doc.notificaciones.direccion}`, { spacing: 1 });
  }
  if (doc.notificaciones.email) {
    addText(`Correo electrónico: ${doc.notificaciones.email}`, { spacing: 1 });
  }
  if (doc.notificaciones.telefono) {
    addText(`Teléfono: ${doc.notificaciones.telefono}`, { spacing: 1 });
  }
  addEmptyLine(2);

  // === FIRMA ===
  addText('Atentamente,');
  addEmptyLine(2);

  // Signature line
  pdf.setDrawColor(0);
  pdf.line(margin, y, margin + 70, y);
  y += lineHeight;

  addText(doc.firma.nombre.toUpperCase(), { fontStyle: 'bold', spacing: 0 });
  addText(`C.C. ${doc.firma.cedula}`);

  // Save
  const fileName = `Derecho_de_Peticion_${doc.firma.cedula}_${new Date().toISOString().slice(0, 10)}.pdf`;
  pdf.save(fileName);

  return fileName;
}
