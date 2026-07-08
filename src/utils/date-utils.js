/**
 * Date utilities for Colombian business day calculations.
 * Includes Colombian national holidays (festivos).
 */

/**
 * Colombian fixed and movable holidays for common years.
 * Ley Emiliani (Ley 51 de 1983) moves some holidays to the next Monday.
 */
function getColombianHolidays(year) {
  const fixed = [
    [0, 1],   // Año Nuevo
    [4, 1],   // Día del Trabajo
    [6, 20],  // Grito de Independencia
    [7, 7],   // Batalla de Boyacá
    [11, 8],  // Inmaculada Concepción
    [11, 25], // Navidad
  ];

  // Emiliani holidays — moved to the following Monday
  const emiliani = [
    [0, 6],   // Reyes Magos
    [2, 19],  // San José
    [5, 29],  // San Pedro y San Pablo
    [7, 15],  // Asunción de la Virgen
    [9, 12],  // Día de la Raza
    [10, 1],  // Todos los Santos
    [10, 11], // Independencia de Cartagena
  ];

  const holidays = [];

  // Fixed holidays
  for (const [month, day] of fixed) {
    holidays.push(new Date(year, month, day));
  }

  // Emiliani: move to next Monday if not already Monday
  for (const [month, day] of emiliani) {
    const date = new Date(year, month, day);
    const dow = date.getDay();
    if (dow === 1) {
      holidays.push(date); // Already Monday
    } else {
      // Move to next Monday
      const diff = dow === 0 ? 1 : (8 - dow);
      holidays.push(new Date(year, month, day + diff));
    }
  }

  // Easter-dependent holidays (approximate — using Computus algorithm)
  const easter = getEasterDate(year);
  const easterDependentOffsets = [
    -3,  // Jueves Santo
    -2,  // Viernes Santo
    43,  // Ascensión del Señor (moved to Monday)
    64,  // Corpus Christi (moved to Monday)
    71,  // Sagrado Corazón (moved to Monday)
  ];

  holidays.push(addDays(easter, -3)); // Jueves Santo (fixed relative to Easter)
  holidays.push(addDays(easter, -2)); // Viernes Santo (fixed relative to Easter)

  // Ascension, Corpus, Sagrado Corazón are Emiliani
  for (const offset of [43, 64, 71]) {
    const date = addDays(easter, offset);
    const dow = date.getDay();
    if (dow === 1) {
      holidays.push(date);
    } else {
      const diff = dow === 0 ? 1 : (8 - dow);
      holidays.push(addDays(date, diff));
    }
  }

  return holidays;
}

/**
 * Computus algorithm for Easter date
 */
function getEasterDate(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function isSameDay(d1, d2) {
  return d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();
}

/**
 * Check if a date is a business day (not weekend, not holiday)
 */
function isBusinessDay(date) {
  const dow = date.getDay();
  if (dow === 0 || dow === 6) return false; // Weekend

  const holidays = getColombianHolidays(date.getFullYear());
  return !holidays.some(h => isSameDay(h, date));
}

/**
 * Calculate deadline by adding N business days to a start date
 * @param {Date} startDate
 * @param {number} businessDays
 * @returns {Date}
 */
export function calculateDeadline(startDate, businessDays) {
  let current = new Date(startDate);
  let count = 0;

  while (count < businessDays) {
    current = addDays(current, 1);
    if (isBusinessDay(current)) {
      count++;
    }
  }

  return current;
}

/**
 * Format date as "7 de julio de 2026"
 */
export function formatDateLong(date) {
  const months = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
  ];
  return `${date.getDate()} de ${months[date.getMonth()]} de ${date.getFullYear()}`;
}

/**
 * Format date as "07/07/2026"
 */
export function formatDateShort(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${date.getFullYear()}`;
}

export { getColombianHolidays, isBusinessDay };
