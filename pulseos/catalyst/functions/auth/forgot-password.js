import { success, failure, getSafeBody, logEvent } from '../../shared/utils.js';
import { validateEmail } from '../../shared/validator.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function forgotPassword(event) {
  const body = getSafeBody(event);
  logEvent('info', 'forgot-password.request', { email: body.email });

  const emailValidation = validateEmail(body.email);
  if (!emailValidation.valid) return failure(emailValidation.message, null, 400);

  return success({ message: 'If the account exists, a reset link has been sent.' }, { message: 'Reset link queued.' });
});
