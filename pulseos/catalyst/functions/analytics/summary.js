import { success, logEvent } from '../../shared/utils.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function analyticsSummary(event) {
  logEvent('info', 'analytics.summary.request', { source: event.source || 'unknown' });

  return success({
    occupancy: 78,
    appointmentsToday: 24,
    averageWaitTime: 11,
    patientSatisfaction: 96,
  }, { message: 'Analytics summary generated.' });
});
