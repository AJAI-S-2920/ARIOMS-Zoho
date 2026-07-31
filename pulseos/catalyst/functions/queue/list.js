import { success, parsePagination, logEvent } from '../../shared/utils.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function listQueue(event) {
  const { page, limit } = parsePagination(event);
  logEvent('info', 'queue.list.request', { page, limit });

  const queue = [
    { id: 'q_001', ticket: 'T-001', patientName: 'Asha', status: 'waiting' },
    { id: 'q_002', ticket: 'T-002', patientName: 'Ravi', status: 'in_progress' },
  ];

  return success(queue, { page, limit, total: queue.length });
});
