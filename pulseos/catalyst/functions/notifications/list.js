import { success, parsePagination, logEvent } from '../../shared/utils.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function listNotifications(event) {
  const { page, limit } = parsePagination(event);
  logEvent('info', 'notifications.list.request', { page, limit });

  const notifications = [
    { id: 'n_001', type: 'appointment_reminder', message: 'Appointment tomorrow at 10:30 AM.', read: false },
    { id: 'n_002', type: 'queue_update', message: 'You are next in line.', read: true },
  ];

  return success(notifications, { page, limit, total: notifications.length });
});
