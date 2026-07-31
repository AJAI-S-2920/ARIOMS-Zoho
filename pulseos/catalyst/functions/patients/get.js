import { success, failure, getSafeBody, logEvent } from '../../shared/utils.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function getPatient(event) {
  const { id } = event.pathParams || {};
  logEvent('info', 'patients.get.request', { id });

  if (!id) return failure('Patient id is required.', null, 400);

  return success({
    id,
    name: 'Sample Patient',
    email: 'sample@arioms.health',
    bloodGroup: 'O+',
    allergies: ['Penicillin'],
  });
});
