import { success, failure, getSafeBody, logEvent } from '../../shared/utils.js';
import { validateRequired } from '../../shared/validator.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function createAppointment(event) {
  const body = getSafeBody(event);
  logEvent('info', 'appointments.create.request', { patientId: body.patientId, doctorId: body.doctorId });

  const patientValidation = validateRequired(body.patientId, 'Patient id');
  const doctorValidation = validateRequired(body.doctorId, 'Doctor id');
  if (!patientValidation.valid) return failure(patientValidation.message, null, 400);
  if (!doctorValidation.valid) return failure(doctorValidation.message, null, 400);

  return success({
    id: `apt_${Date.now()}`,
    ...body,
    status: 'scheduled',
  }, { message: 'Appointment created.' });
});
