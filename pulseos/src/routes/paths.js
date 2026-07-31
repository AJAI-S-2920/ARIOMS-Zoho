/**
 * Centralized route path constants.
 * All navigation references use these constants — never raw strings.
 */

export const PATHS = {
  // Public
  LANDING:     "/",
  LOGIN:       "/login",
  REGISTER:    "/register",
  FORGOT_PWD:  "/forgot-password",
  RESET_PWD:   "/reset-password",

  // Patient
  PATIENT_DASHBOARD:    "/patient/dashboard",
  PATIENT_APPOINTMENTS: "/patient/appointments",
  PATIENT_REPORTS:      "/patient/reports",
  PATIENT_PRESCRIPTIONS:"/patient/prescriptions",
  PATIENT_PROFILE:      "/patient/profile",
  PATIENT_QR_CARD:      "/patient/emergency-card",

  // Doctor
  DOCTOR_DASHBOARD:     "/doctor/dashboard",
  DOCTOR_APPOINTMENTS:  "/doctor/appointments",
  DOCTOR_PATIENTS:      "/doctor/patients",
  DOCTOR_PRESCRIPTIONS: "/doctor/prescriptions",
  DOCTOR_PROFILE:       "/doctor/profile",

  // Receptionist
  RECEPTION_DASHBOARD:  "/reception/dashboard",
  RECEPTION_QUEUE:      "/reception/queue",
  RECEPTION_APPOINTMENTS:"/reception/appointments",
  RECEPTION_PROFILE:    "/reception/profile",

  // Admin
  ADMIN_DASHBOARD:      "/admin/dashboard",
  ADMIN_USERS:          "/admin/users",
  ADMIN_ANALYTICS:      "/admin/analytics",
  ADMIN_SETTINGS:       "/admin/settings",
  ADMIN_PROFILE:        "/admin/profile",

  // Shared
  NOTIFICATIONS:        "/notifications",
  SEARCH:               "/search",
  SETTINGS:             "/settings",
  NOT_FOUND:            "*",
};

export const ROLE_HOME = {
  patient:      PATHS.PATIENT_DASHBOARD,
  doctor:       PATHS.DOCTOR_DASHBOARD,
  receptionist: PATHS.RECEPTION_DASHBOARD,
  admin:        PATHS.ADMIN_DASHBOARD,
};
