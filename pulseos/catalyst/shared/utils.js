export function success(data, meta = {}) {
  return {
    success: true,
    data,
    meta,
  };
}

export function failure(message, details = null, statusCode = 400) {
  return {
    success: false,
    error: message,
    details,
    statusCode,
  };
}

export function getSafeBody(event) {
  if (!event || !event.body) return {};
  if (typeof event.body === 'string') {
    try {
      return JSON.parse(event.body);
    } catch {
      return {};
    }
  }
  return event.body;
}

export function getAuthUser(event) {
  const authHeader = event.headers?.authorization || event.headers?.Authorization || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.replace('Bearer ', '').trim();
  return token ? { token } : null;
}

export function parsePagination(event) {
  const query = event.queryParams || {};
  const page = Number(query.page || 1);
  const limit = Number(query.limit || 20);
  return { page: Number.isFinite(page) && page > 0 ? page : 1, limit: Number.isFinite(limit) && limit > 0 ? limit : 20 };
}

export function logEvent(level, message, details = {}) {
  const payload = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...details,
  };
  console.log(JSON.stringify(payload));
}
