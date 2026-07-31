function isNonEmpty(value) {
  if (typeof value === 'string') return value.trim().length > 0;
  return value !== undefined && value !== null;
}

export function validateRequired(value, fieldName) {
  if (!isNonEmpty(value)) return { valid: false, message: `${fieldName} is required.` };
  return { valid: true };
}

export function validateEmail(value) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value || '')) return { valid: false, message: 'Invalid email address.' };
  return { valid: true };
}

export function validatePassword(value) {
  if ((value || '').length < 8) return { valid: false, message: 'Password must be at least 8 characters.' };
  return { valid: true };
}

export function validateRole(value) {
  const roles = ['patient', 'doctor', 'receptionist', 'admin'];
  if (!roles.includes(value)) return { valid: false, message: 'Invalid role.' };
  return { valid: true };
}
