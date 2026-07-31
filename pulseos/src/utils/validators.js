/**
 * Input validation utilities.
 * Returns { valid: boolean, message: string }.
 * Pure functions — no DOM / React dependencies.
 */

export function validateEmail(email) {
  if (!email?.trim()) return { valid: false, message: "Email is required." };
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(email)) return { valid: false, message: "Enter a valid email address." };
  return { valid: true, message: "" };
}

export function validatePassword(password) {
  if (!password) return { valid: false, message: "Password is required." };
  if (password.length < 8) return { valid: false, message: "Password must be at least 8 characters." };
  if (!/[A-Z]/.test(password)) return { valid: false, message: "Include at least one uppercase letter." };
  if (!/[0-9]/.test(password)) return { valid: false, message: "Include at least one number." };
  if (!/[^A-Za-z0-9]/.test(password)) return { valid: false, message: "Include at least one special character." };
  return { valid: true, message: "" };
}

export function validatePhone(phone) {
  if (!phone?.trim()) return { valid: false, message: "Phone number is required." };
  const re = /^[6-9]\d{9}$/;
  if (!re.test(phone.replace(/\s+/g, "")))
    return { valid: false, message: "Enter a valid 10-digit Indian mobile number." };
  return { valid: true, message: "" };
}

export function validateRequired(value, label = "This field") {
  if (value === null || value === undefined || String(value).trim() === "")
    return { valid: false, message: `${label} is required.` };
  return { valid: true, message: "" };
}

export function validateDate(dateStr, label = "Date") {
  if (!dateStr) return { valid: false, message: `${label} is required.` };
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return { valid: false, message: `${label} is not a valid date.` };
  return { valid: true, message: "" };
}

export function validateFutureDate(dateStr, label = "Date") {
  const base = validateDate(dateStr, label);
  if (!base.valid) return base;
  if (new Date(dateStr) <= new Date())
    return { valid: false, message: `${label} must be in the future.` };
  return { valid: true, message: "" };
}

export function validateFileSize(file, maxMB = 10) {
  if (!file) return { valid: false, message: "No file selected." };
  if (file.size > maxMB * 1024 * 1024)
    return { valid: false, message: `File must be smaller than ${maxMB} MB.` };
  return { valid: true, message: "" };
}

export function validateFileType(file, allowedTypes = []) {
  if (!file) return { valid: false, message: "No file selected." };
  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type))
    return { valid: false, message: `Allowed types: ${allowedTypes.join(", ")}.` };
  return { valid: true, message: "" };
}

/**
 * Validate an entire form object against a schema map.
 * schema: { fieldName: (value) => { valid, message } }
 * Returns { isValid: boolean, errors: { fieldName: string } }
 */
export function validateForm(values, schema) {
  const errors = {};
  let isValid = true;

  for (const [field, validator] of Object.entries(schema)) {
    const result = validator(values[field]);
    if (!result.valid) {
      errors[field] = result.message;
      isValid = false;
    }
  }

  return { isValid, errors };
}
