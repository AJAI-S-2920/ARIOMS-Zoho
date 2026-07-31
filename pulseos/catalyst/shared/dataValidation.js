import { validateEmail, validateRequired } from './validator.js';

export function validateUserPayload(payload) {
  const errors = [];
  const name = validateRequired(payload?.name, 'Name');
  const email = validateEmail(payload?.email);
  const role = validateRequired(payload?.role, 'Role');
  if (!name.valid) errors.push(name.message);
  if (!email.valid) errors.push(email.message);
  if (!role.valid) errors.push(role.message);
  return { valid: errors.length === 0, errors };
}

export function validatePatientPayload(payload) {
  const errors = [];
  const name = validateRequired(payload?.name, 'Name');
  if (!name.valid) errors.push(name.message);
  return { valid: errors.length === 0, errors };
}

export function validateAppointmentPayload(payload) {
  const errors = [];
  const patientId = validateRequired(payload?.patientId, 'Patient id');
  const doctorId = validateRequired(payload?.doctorId, 'Doctor id');
  const slot = validateRequired(payload?.slot, 'Slot');
  if (!patientId.valid) errors.push(patientId.message);
  if (!doctorId.valid) errors.push(doctorId.message);
  if (!slot.valid) errors.push(slot.message);
  return { valid: errors.length === 0, errors };
}

export function validatePrescriptionPayload(payload) {
  const errors = [];
  const patientId = validateRequired(payload?.patientId, 'Patient id');
  const diagnosis = validateRequired(payload?.diagnosis, 'Diagnosis');
  if (!patientId.valid) errors.push(patientId.message);
  if (!diagnosis.valid) errors.push(diagnosis.message);
  return { valid: errors.length === 0, errors };
}

export function validateEmergencyQrPayload(payload) {
  const errors = [];
  const patientId = validateRequired(payload?.patientId, 'Patient id');
  const qrValue = validateRequired(payload?.qrValue, 'QR value');
  if (!patientId.valid) errors.push(patientId.message);
  if (!qrValue.valid) errors.push(qrValue.message);
  return { valid: errors.length === 0, errors };
}
