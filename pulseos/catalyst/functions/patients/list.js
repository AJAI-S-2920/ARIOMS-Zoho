import { success, parsePagination, logEvent } from '../../shared/utils.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function listPatients(event) {
  const { page, limit } = parsePagination(event);
  logEvent('info', 'patients.list.request', { page, limit });

  const patients = Array.from({ length: Math.min(limit, 5) }).map((_, index) => ({
    id: `pat_${index + 1}`,
    name: `Patient ${index + 1}`,
    email: `patient${index + 1}@arioms.health`,
    status: 'active',
    role: 'patient',
  }));

  return success(patients, { page, limit, total: 25 });
});
