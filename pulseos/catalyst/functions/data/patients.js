import { success, failure, getSafeBody, logEvent } from '../../shared/utils.js';
import { validatePatientPayload } from '../../shared/dataValidation.js';
import { dataStore } from '../../shared/dataStore.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function patientsHandler(event) {
  const method = event.httpMethod || 'GET';
  const body = getSafeBody(event);
  logEvent('info', 'data.patients.request', { method });

  if (method === 'POST') {
    const validation = validatePatientPayload(body);
    if (!validation.valid) return failure('Validation failed.', validation.errors, 400);

    const payload = {
      id: `pat_${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return success(dataStore.createRecord(dataStore.tables.patients.name, payload));
  }

  if (method === 'GET') {
    const id = event.pathParams?.id || body.id;
    if (id) return success(dataStore.fetchRecord(dataStore.tables.patients.name, id));
    return success(dataStore.listRecords(dataStore.tables.patients.name));
  }

  if (method === 'PUT') {
    const id = event.pathParams?.id || body.id;
    if (!id) return failure('Patient id is required.', null, 400);
    return success(dataStore.updateRecord(dataStore.tables.patients.name, id, { ...body, updatedAt: new Date().toISOString() }));
  }

  if (method === 'DELETE') {
    const id = event.pathParams?.id || body.id;
    if (!id) return failure('Patient id is required.', null, 400);
    return success(dataStore.deleteRecord(dataStore.tables.patients.name, id));
  }

  return failure('Method not allowed.', null, 405);
});
