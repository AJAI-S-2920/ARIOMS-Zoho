import { success, parsePagination, logEvent } from '../../shared/utils.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function listReports(event) {
  const { page, limit } = parsePagination(event);
  logEvent('info', 'reports.list.request', { page, limit });

  const reports = [
    { id: 'rep_001', patientId: 'pat_001', type: 'CBC', uploadedAt: '2026-07-29T10:00:00Z' },
    { id: 'rep_002', patientId: 'pat_001', type: 'MRI', uploadedAt: '2026-07-28T09:00:00Z' },
  ];

  return success(reports, { page, limit, total: reports.length });
});
