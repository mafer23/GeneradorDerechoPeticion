/**
 * EPS database with contact information for filing petitions.
 * Sources: Official EPS websites, Supersalud directory.
 */

export const EPS_LIST = [
  {
    id: 'nueva-eps',
    name: 'Nueva EPS',
    pqrsUrl: 'https://www.nuevaeps.com.co/atencion-al-usuario',
    pqrsEmail: 'servicioalcliente@nuevaeps.com.co',
    phone: '01 8000 954 400',
    instructions: 'Radique a través del portal de atención al usuario o en cualquier oficina de atención.',
  },
  {
    id: 'sanitas',
    name: 'EPS Sanitas',
    pqrsUrl: 'https://www.epssanitas.com',
    pqrsEmail: 'servicioalcliente@epssanitas.com',
    phone: '(601) 589 60 20',
    instructions: 'Use la oficina virtual de Sanitas o radique en la sección de PQRS de su portal web.',
  },
  {
    id: 'sura',
    name: 'EPS SURA',
    pqrsUrl: 'https://www.epssura.com/escribanos-tu-pqrs',
    pqrsEmail: 'lineacliente@sura.com.co',
    phone: '01 8000 519 519',
    instructions: 'Ingrese al portal de PQRS de EPS SURA o radique en cualquier sede.',
  },
  {
    id: 'famisanar',
    name: 'Famisanar',
    pqrsUrl: 'https://www.famisanar.com.co',
    pqrsEmail: 'servicioalcliente@famisanar.com.co',
    phone: '(601) 307 70 00',
    instructions: 'Radique por email a servicioalcliente@famisanar.com.co o en el portal web.',
  },
  {
    id: 'compensar',
    name: 'Compensar EPS',
    pqrsUrl: 'https://corporativo.compensar.com/salud/radicar-pqrs',
    pqrsEmail: 'compensarepsjuridica@compensarsalud.com',
    phone: '(601) 428 11 11',
    instructions: 'Use el formulario de radicación de PQRS en el portal corporativo de Compensar.',
  },
  {
    id: 'capital-salud',
    name: 'Capital Salud',
    pqrsUrl: 'https://www.capitalsalud.gov.co',
    pqrsEmail: 'notificaciones@capitalsalud.gov.co',
    phone: '(601) 386 60 00',
    instructions: 'Radique a través del formulario web o en las oficinas de atención al usuario.',
  },
  {
    id: 'coosalud',
    name: 'Coosalud',
    pqrsUrl: 'https://www.coosalud.com',
    pqrsEmail: 'servicioalcliente@coosalud.com',
    phone: '01 8000 954 570',
    instructions: 'Radique en la sección de PQRS del portal web o en sus oficinas.',
  },
  {
    id: 'salud-total',
    name: 'Salud Total',
    pqrsUrl: 'https://www.saludtotal.com.co',
    pqrsEmail: 'servicioalcliente@saludtotal.com.co',
    phone: '01 8000 114 524',
    instructions: 'Use el portal de atención al usuario o radique en cualquier oficina de Salud Total.',
  },
  {
    id: 'mutual-ser',
    name: 'Mutual Ser',
    pqrsUrl: 'https://www.mutualser.com',
    pqrsEmail: 'atencionalusuario@mutualser.com',
    phone: '01 8000 116 882',
    instructions: 'Radique en la sección de PQRS del portal web o en oficinas.',
  },
  {
    id: 'emssanar',
    name: 'Emssanar',
    pqrsUrl: 'https://www.emssanar.org.co',
    pqrsEmail: 'atencionalusuario@emssanar.org.co',
    phone: '(602) 723 55 55',
    instructions: 'Use el portal de PQRS o radique en cualquier oficina de Emssanar.',
  },
  {
    id: 'sos',
    name: 'S.O.S. EPS',
    pqrsUrl: 'https://www.sos.com.co',
    pqrsEmail: 'servicioalcliente@sos.com.co',
    phone: '(602) 485 60 00',
    instructions: 'Radique a través del formulario PQRS en la web o en oficinas de atención.',
  },
  {
    id: 'otra',
    name: 'Otra EPS',
    pqrsUrl: '',
    pqrsEmail: '',
    phone: '',
    instructions: 'Busque la sección de "Atención al Ciudadano" o "PQRS" en la página web oficial de su EPS.',
  },
];

/**
 * Get EPS by ID
 */
export function getEpsById(id) {
  return EPS_LIST.find(eps => eps.id === id) || EPS_LIST[EPS_LIST.length - 1];
}
