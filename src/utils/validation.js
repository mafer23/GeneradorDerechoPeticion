/**
 * Form validation utilities.
 */

const VALIDATORS = {
  required: (value) => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return 'Este campo es obligatorio';
    }
    return null;
  },

  cedula: (value) => {
    if (!value) return 'Ingrese su número de cédula';
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length < 6 || cleaned.length > 12) {
      return 'La cédula debe tener entre 6 y 12 dígitos';
    }
    return null;
  },

  email: (value) => {
    if (!value) return null; // Optional
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(value)) {
      return 'Ingrese un correo electrónico válido';
    }
    return null;
  },

  phone: (value) => {
    if (!value) return null; // Optional
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length < 7 || cleaned.length > 13) {
      return 'Ingrese un número de teléfono válido';
    }
    return null;
  },

  nombre: (value) => {
    if (!value || value.trim().length < 3) {
      return 'Ingrese su nombre completo';
    }
    if (!/\s/.test(value.trim())) {
      return 'Ingrese nombre y apellido';
    }
    return null;
  },

  minLength: (min) => (value) => {
    if (!value || value.trim().length < min) {
      return `Debe tener al menos ${min} caracteres`;
    }
    return null;
  },
};

/**
 * Validate a single field
 * @param {string} value
 * @param {string[]} rules - Array of validator names
 * @returns {string|null} - Error message or null
 */
export function validateField(value, rules) {
  for (const rule of rules) {
    let validator;
    if (typeof rule === 'function') {
      validator = rule;
    } else if (typeof rule === 'string') {
      validator = VALIDATORS[rule];
    }
    if (validator) {
      const error = validator(value);
      if (error) return error;
    }
  }
  return null;
}

/**
 * Validate a form object
 * @param {Object} formData - { fieldName: value }
 * @param {Object} rulesMap - { fieldName: [rules] }
 * @returns {Object} - { isValid, errors: { fieldName: errorMsg } }
 */
export function validateForm(formData, rulesMap) {
  const errors = {};
  let isValid = true;

  for (const [field, rules] of Object.entries(rulesMap)) {
    const error = validateField(formData[field], rules);
    if (error) {
      errors[field] = error;
      isValid = false;
    }
  }

  return { isValid, errors };
}

export { VALIDATORS };
