import { success, parsePagination, logEvent } from '../../shared/utils.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function listAppointments(event) {
  const { page, limit } = parsePagination(event);
  logEvent('info', 'appointments.list.request', { page, limit });

  const appointments = [
    { id: 'apt_001', patientId: 'pat_001', doctorId: 'doc_001', status: 'scheduled', slot: '2026-08-01T10:30:00Z' },
    { id: 'apt_002', patientId: 'pat_002', doctorId: 'doc_001', status: 'confirmed', slot: '2026-08-01T14:00:00Z' },
  ];

  return success(appointments, { page, limit, total: appointments.length });
});
