import { success, failure, getSafeBody, logEvent } from '../../shared/utils.js';
import { validateRequired } from '../../shared/validator.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function createPrescription(event) {
  const body = getSafeBody(event);
  logEvent('info', 'prescriptions.create.request', { patientId: body.patientId });

  const patientValidation = validateRequired(body.patientId, 'Patient id');
  const diagnosisValidation = validateRequired(body.diagnosis, 'Diagnosis');
  if (!patientValidation.valid) return failure(patientValidation.message, null, 400);
  if (!diagnosisValidation.valid) return failure(diagnosisValidation.message, null, 400);

  return success({
    id: `rx_${Date.now()}`,
    patientId: body.patientId,
    diagnosis: body.diagnosis,
    medications: body.medications || [],
    status: 'issued',
  }, { message: 'Prescription created.' });
});
