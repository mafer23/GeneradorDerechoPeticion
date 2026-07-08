/**
 * Problem types for EPS-related petitions.
 * Each type includes templates for generating the legal document.
 */

export const PROBLEM_TYPES = [
  {
    id: 'cita-negada',
    label: 'Cita médica negada o sin agendar',
    icon: '🏥',
    description: 'Le negaron una cita, no hay agenda disponible o lo mandaron a esperar meses.',
    guidedQuestions: [
      '¿Qué tipo de cita necesita? (medicina general, especialista, control, etc.)',
      '¿Cuándo la solicitó?',
      '¿Qué le respondieron?',
      '¿Tiene orden médica o remisión?',
    ],
    generateHechos: (data) => {
      const hechos = [
        `Soy afiliado(a) a ${data.epsName} y me encuentro en necesidad de atención médica.`,
        `El día ${data.fechaSolicitud || '[fecha de la solicitud]'}, solicité una cita de ${data.tipoCita || 'especialista'} ${data.medicoTratante ? `por remisión del Dr(a). ${data.medicoTratante}` : ''}.`,
        `A la fecha, la EPS ${data.respuestaEps ? `respondió que: "${data.respuestaEps}"` : 'no ha dado respuesta efectiva a mi solicitud'}, vulnerando mi derecho fundamental a la salud consagrado en la Constitución Política.`,
        data.tieneOrden === 'si' ? 'Cuento con orden médica que soporta la necesidad de esta atención.' : '',
        `Han transcurrido más de ${data.diasEspera || 'los términos razonables'} sin que se haya asignado la cita solicitada, poniendo en riesgo mi integridad física y mi derecho a un diagnóstico y tratamiento oportuno.`,
      ];
      return hechos.filter(h => h.trim() !== '');
    },
    generatePeticiones: (data) => [
      `Se me asigne de manera INMEDIATA la cita de ${data.tipoCita || 'especialista'} solicitada, en un término no mayor a 48 horas.`,
      'Se garantice la continuidad en la prestación del servicio de salud, conforme a lo establecido en la Ley Estatutaria de Salud 1751 de 2015.',
      'Se me brinde una respuesta de fondo, clara, precisa y congruente dentro de los términos legales establecidos en la Ley 1755 de 2015.',
    ],
    leyes: [
      'Ley Estatutaria 1751 de 2015 (Derecho fundamental a la salud)',
      'Resolución 1552 de 2013 (Oportunidad en la asignación de citas)',
    ],
  },
  {
    id: 'medicamento-no-entregado',
    label: 'Medicamento no entregado',
    icon: '💊',
    description: 'Le formularon medicamentos y la EPS no los ha entregado o dice que no los tiene.',
    guidedQuestions: [
      '¿Qué medicamento(s) le formularon?',
      '¿Cuándo se los formularon?',
      '¿Ha ido a reclamarlos? ¿Qué le dijeron?',
      '¿Tiene la fórmula médica?',
    ],
    generateHechos: (data) => {
      const hechos = [
        `Soy afiliado(a) a ${data.epsName} y requiero medicamentos esenciales para mi tratamiento médico.`,
        `${data.medicoTratante ? `El Dr(a). ${data.medicoTratante}` : 'Mi médico tratante'} me formuló ${data.medicamentos || 'los medicamentos requeridos'} el día ${data.fechaSolicitud || '[fecha de la formulación]'}.`,
        `Al acudir a la farmacia de la red de ${data.epsName}, ${data.respuestaEps ? `me informaron que: "${data.respuestaEps}"` : 'no me fueron entregados los medicamentos formulados'}.`,
        'La falta de entrega de los medicamentos prescritos pone en grave riesgo mi salud y la continuidad de mi tratamiento médico.',
        data.tieneOrden === 'si' ? 'Cuento con la fórmula médica vigente que soporta esta solicitud.' : '',
      ];
      return hechos.filter(h => h.trim() !== '');
    },
    generatePeticiones: (data) => [
      `Se me haga entrega INMEDIATA de los medicamentos formulados: ${data.medicamentos || '[medicamentos]'}.`,
      'Se garantice la disponibilidad permanente de los medicamentos prescritos en mi tratamiento.',
      'Se me brinde una respuesta de fondo, clara, precisa y congruente dentro de los términos legales establecidos en la Ley 1755 de 2015.',
    ],
    leyes: [
      'Ley Estatutaria 1751 de 2015 (Derecho fundamental a la salud)',
      'Resolución 1604 de 2013 (Suministro de medicamentos)',
    ],
  },
  {
    id: 'cirugia-sin-autorizar',
    label: 'Cirugía o procedimiento sin autorizar',
    icon: '🔬',
    description: 'Le ordenaron una cirugía, examen o procedimiento y la EPS no lo ha autorizado.',
    guidedQuestions: [
      '¿Qué procedimiento o cirugía le ordenaron?',
      '¿Quién lo ordenó y cuándo?',
      '¿Radicó la solicitud de autorización? ¿Qué le respondieron?',
      '¿Tiene la orden médica?',
    ],
    generateHechos: (data) => {
      const hechos = [
        `Soy afiliado(a) a ${data.epsName} y requiero un procedimiento médico esencial.`,
        `${data.medicoTratante ? `El Dr(a). ${data.medicoTratante}` : 'Mi médico tratante'} ordenó la realización de ${data.procedimiento || 'el procedimiento médico'} el día ${data.fechaSolicitud || '[fecha de la orden]'}.`,
        data.numeroAutorizacion ? `Se radicó solicitud de autorización con número ${data.numeroAutorizacion}.` : 'Se radicó la solicitud de autorización ante la EPS.',
        `A la fecha, ${data.respuestaEps ? `la EPS respondió: "${data.respuestaEps}"` : 'la EPS no ha emitido la autorización correspondiente'}, dilatando injustificadamente un procedimiento necesario para mi salud.`,
        'La demora en la autorización constituye una barrera de acceso al servicio de salud, en contravía de lo dispuesto por la Ley Estatutaria de Salud.',
        data.tieneOrden === 'si' ? 'Cuento con la orden médica que soporta la necesidad clínica de este procedimiento.' : '',
      ];
      return hechos.filter(h => h.trim() !== '');
    },
    generatePeticiones: (data) => [
      `Se autorice de manera INMEDIATA el procedimiento/cirugía: ${data.procedimiento || '[procedimiento]'}, según lo ordenado por mi médico tratante.`,
      'Se programe la fecha de realización del procedimiento dentro de los 5 días calendario siguientes a la autorización.',
      'Se me brinde una respuesta de fondo, clara, precisa y congruente dentro de los términos legales establecidos en la Ley 1755 de 2015.',
    ],
    leyes: [
      'Ley Estatutaria 1751 de 2015 (Derecho fundamental a la salud)',
      'Resolución 1552 de 2013 (Oportunidad en procedimientos)',
    ],
  },
  {
    id: 'examen-sin-agendar',
    label: 'Examen de diagnóstico sin agendar',
    icon: '🧪',
    description: 'Le ordenaron exámenes (laboratorio, imágenes, etc.) y no se los han programado.',
    guidedQuestions: [
      '¿Qué exámenes le ordenaron?',
      '¿Cuándo se los ordenaron?',
      '¿Ha intentado agendarlos? ¿Qué le dijeron?',
      '¿Tiene la orden médica?',
    ],
    generateHechos: (data) => {
      const hechos = [
        `Soy afiliado(a) a ${data.epsName} y requiero exámenes de diagnóstico para continuar mi proceso de atención médica.`,
        `${data.medicoTratante ? `El Dr(a). ${data.medicoTratante}` : 'Mi médico tratante'} ordenó la realización de ${data.examenes || 'los exámenes diagnósticos'} el día ${data.fechaSolicitud || '[fecha de la orden]'}.`,
        `Al intentar agendar dichos exámenes, ${data.respuestaEps ? `me informaron: "${data.respuestaEps}"` : 'no ha sido posible obtener una fecha de realización'}.`,
        'Sin los resultados de los exámenes ordenados, mi médico tratante no puede continuar con el diagnóstico ni definir un tratamiento adecuado, poniendo en riesgo mi salud.',
        data.tieneOrden === 'si' ? 'Cuento con la orden médica vigente que respalda esta solicitud.' : '',
      ];
      return hechos.filter(h => h.trim() !== '');
    },
    generatePeticiones: (data) => [
      `Se agende y realicen de manera OPORTUNA los exámenes ordenados: ${data.examenes || '[exámenes]'}.`,
      'Se garantice la entrega de resultados en los tiempos establecidos para no dilatar mi proceso de atención.',
      'Se me brinde una respuesta de fondo, clara, precisa y congruente dentro de los términos legales establecidos en la Ley 1755 de 2015.',
    ],
    leyes: [
      'Ley Estatutaria 1751 de 2015 (Derecho fundamental a la salud)',
      'Resolución 1552 de 2013 (Oportunidad en la realización de exámenes diagnósticos)',
    ],
  },
];

/**
 * Get problem type by ID
 */
export function getProblemTypeById(id) {
  return PROBLEM_TYPES.find(pt => pt.id === id);
}
