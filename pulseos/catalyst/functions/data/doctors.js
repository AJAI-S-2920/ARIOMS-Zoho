import { success, failure, getSafeBody, logEvent } from '../../shared/utils.js';
import { validateRequired } from '../../shared/validator.js';
import { dataStore } from '../../shared/dataStore.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function doctorsHandler(event) {
  const method = event.httpMethod || 'GET';
  const body = getSafeBody(event);
  logEvent('info', 'data.doctors.request', { method });

  if (method === 'POST') {
    const validation = validateRequired(body?.name, 'Name');
    if (!validation.valid) return failure(validation.message, null, 400);

    const payload = {
      id: `doc_${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return success(dataStore.createRecord(dataStore.tables.doctors.name, payload));
  }

  if (method === 'GET') {
    const id = event.pathParams?.id || body.id;
    if (id) return success(dataStore.fetchRecord(dataStore.tables.doctors.name, id));
    return success(dataStore.listRecords(dataStore.tables.doctors.name));
  }

  if (method === 'PUT') {
    const id = event.pathParams?.id || body.id;
    if (!id) return failure('Doctor id is required.', null, 400);
    return success(dataStore.updateRecord(dataStore.tables.doctors.name, id, { ...body, updatedAt: new Date().toISOString() }));
  }

  if (method === 'DELETE') {
    const id = event.pathParams?.id || body.id;
    if (!id) return failure('Doctor id is required.', null, 400);
    return success(dataStore.deleteRecord(dataStore.tables.doctors.name, id));
  }

  return failure('Method not allowed.', null, 405);
});
