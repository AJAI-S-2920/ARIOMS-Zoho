import { success, failure, getSafeBody, logEvent } from '../../shared/utils.js';
import { validateUserPayload } from '../../shared/dataValidation.js';
import { dataStore } from '../../shared/dataStore.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function usersHandler(event) {
  const method = event.httpMethod || 'GET';
  const body = getSafeBody(event);
  logEvent('info', 'data.users.request', { method });

  if (method === 'POST') {
    const validation = validateUserPayload(body);
    if (!validation.valid) return failure('Validation failed.', validation.errors, 400);

    const payload = {
      id: `usr_${Date.now()}`,
      ...body,
      passwordHash: `hash_${Date.now()}`,
      status: body.status || 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return success(dataStore.createRecord(dataStore.tables.users.name, payload));
  }

  if (method === 'GET') {
    const id = event.pathParams?.id || body.id;
    if (id) return success(dataStore.fetchRecord(dataStore.tables.users.name, id));
    return success(dataStore.listRecords(dataStore.tables.users.name));
  }

  if (method === 'PUT') {
    const id = event.pathParams?.id || body.id;
    if (!id) return failure('User id is required.', null, 400);
    return success(dataStore.updateRecord(dataStore.tables.users.name, id, { ...body, updatedAt: new Date().toISOString() }));
  }

  if (method === 'DELETE') {
    const id = event.pathParams?.id || body.id;
    if (!id) return failure('User id is required.', null, 400);
    return success(dataStore.deleteRecord(dataStore.tables.users.name, id));
  }

  return failure('Method not allowed.', null, 405);
});
