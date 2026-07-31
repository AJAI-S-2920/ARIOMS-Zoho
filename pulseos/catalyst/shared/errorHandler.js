export function handleError(error, context = 'request') {
  const message = error?.message || 'Internal server error';
  const statusCode = error?.statusCode || 500;
  return {
    success: false,
    error: message,
    context,
    statusCode,
  };
}

export function withErrorHandling(handler) {
  return async function wrapped(event) {
    try {
      return await handler(event);
    } catch (error) {
      return handleError(error, handler.name || 'handler');
    }
  };
}
