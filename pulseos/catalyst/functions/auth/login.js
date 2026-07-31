import { success, failure, getSafeBody, getAuthUser, logEvent } from '../../shared/utils.js';
import { validateEmail, validatePassword } from '../../shared/validator.js';
import { handleError, withErrorHandling } from '../../shared/errorHandler.js';

const demoUsers = {
  'patient@arioms.health': { id: 'pat_001', name: 'Patient Demo', role: 'patient' },
  'doctor@arioms.health': { id: 'doc_001', name: 'Doctor Demo', role: 'doctor' },
  'reception@arioms.health': { id: 'rec_001', name: 'Reception Demo', role: 'receptionist' },
  'admin@arioms.health': { id: 'adm_001', name: 'Admin Demo', role: 'admin' },
};

export default withErrorHandling(async function login(event) {
  const body = getSafeBody(event);
  const authUser = getAuthUser(event);

  if (authUser) {
    logEvent('info', 'login.request_with_token', { email: body.email });
  }

  const emailValidation = validateEmail(body.email);
  const passwordValidation = validatePassword(body.password);

  if (!emailValidation.valid) return failure(emailValidation.message, null, 400);
  if (!passwordValidation.valid) return failure(passwordValidation.message, null, 400);

  const user = demoUsers[body.email.toLowerCase()];
  if (!user) return failure('No account found.', null, 404);

  return success({
    user: { ...user, email: body.email },
    token: 'demo-jwt-token',
  }, { message: 'Login successful.' });
});
