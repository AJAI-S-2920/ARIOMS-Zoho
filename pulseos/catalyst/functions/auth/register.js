import { success, failure, getSafeBody, logEvent } from '../../shared/utils.js';
import { validateEmail, validatePassword, validateRequired, validateRole } from '../../shared/validator.js';
import { withErrorHandling } from '../../shared/errorHandler.js';

export default withErrorHandling(async function register(event) {
  const body = getSafeBody(event);
  logEvent('info', 'register.request', { email: body.email, role: body.role });

  const firstName = validateRequired(body.firstName, 'First name');
  const lastName = validateRequired(body.lastName, 'Last name');
  const email = validateEmail(body.email);
  const password = validatePassword(body.password);
  const role = validateRole(body.role);

  if (!firstName.valid) return failure(firstName.message, null, 400);
  if (!lastName.valid) return failure(lastName.message, null, 400);
  if (!email.valid) return failure(email.message, null, 400);
  if (!password.valid) return failure(password.message, null, 400);
  if (!role.valid) return failure(role.message, null, 400);

  return success({
    user: {
      id: `usr_${Date.now()}`,
      name: `${body.firstName} ${body.lastName}`.trim(),
      email: body.email,
      role: body.role,
    },
    token: 'demo-jwt-token',
  }, { message: 'Registration successful.' });
});
