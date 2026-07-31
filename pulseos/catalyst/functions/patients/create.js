import { success, failure, getSafeBody, logEvent } from '../../shared/utils.js';
import { validateRequired, validateEmail } from '../../shared/validator.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function createPatient(event) {
  const body = getSafeBody(event);
  logEvent('info', 'patients.create.request', { email: body.email });

  const nameValidation = validateRequired(body.name, 'Name');
  const emailValidation = validateEmail(body.email);
  if (!nameValidation.valid) return failure(nameValidation.message, null, 400);
  if (!emailValidation.valid) return failure(emailValidation.message, null, 400);

  return success({
    id: `pat_${Date.now()}`,
    name: body.name,
    email: body.email,
    status: 'active',
  }, { message: 'Patient created.' });
});
