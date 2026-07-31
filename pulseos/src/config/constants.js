/**
 * Application-wide constants.
 * Never hardcode these values elsewhere in the codebase.
 */

export const APP = {
  NAME:        "PulseOS",
  TAGLINE:     "The Intelligent Healthcare Operating System",
  VERSION:     "1.0.0",
  SUPPORT_EMAIL: "support@pulseos.health",
  WEBSITE:     "https://pulseos.health",
};

export const ROLES = {
  PATIENT:      "patient",
  DOCTOR:       "doctor",
  RECEPTIONIST: "receptionist",
  ADMIN:        "admin",
};

export const ROLE_LABELS = {
  [ROLES.PATIENT]:      "Patient",
  [ROLES.DOCTOR]:       "Doctor",
  [ROLES.RECEPTIONIST]: "Receptionist",
  [ROLES.ADMIN]:        "Administrator",
};

export const APPOINTMENT_STATUS = {
  PENDING:    "pending",
  CONFIRMED:  "confirmed",
  IN_PROGRESS:"in_progress",
  COMPLETED:  "completed",
  CANCELLED:  "cancelled",
  NO_SHOW:    "no_show",
};

export const APPOINTMENT_STATUS_LABELS = {
  [APPOINTMENT_STATUS.PENDING]:     "Pending",
  [APPOINTMENT_STATUS.CONFIRMED]:   "Confirmed",
  [APPOINTMENT_STATUS.IN_PROGRESS]: "In Progress",
  [APPOINTMENT_STATUS.COMPLETED]:   "Completed",
  [APPOINTMENT_STATUS.CANCELLED]:   "Cancelled",
  [APPOINTMENT_STATUS.NO_SHOW]:     "No Show",
};

export const QUEUE_STATUS = {
  WAITING:    "waiting",
  CALLED:     "called",
  IN_ROOM:    "in_room",
  COMPLETED:  "completed",
  SKIPPED:    "skipped",
};

export const GENDER = {
  MALE:   "male",
  FEMALE: "female",
  OTHER:  "other",
};

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const SPECIALIZATIONS = [
  "General Medicine",
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Dermatology",
  "Gynecology",
  "Ophthalmology",
  "ENT",
  "Psychiatry",
  "Oncology",
  "Radiology",
  "Anesthesiology",
  "Emergency Medicine",
  "Nephrology",
  "Pulmonology",
  "Gastroenterology",
  "Endocrinology",
  "Urology",
  "Rheumatology",
];

export const NOTIFICATION_TYPES = {
  APPOINTMENT_CONFIRMED:  "appointment_confirmed",
  APPOINTMENT_REMINDER:   "appointment_reminder",
  APPOINTMENT_CANCELLED:  "appointment_cancelled",
  PRESCRIPTION_READY:     "prescription_ready",
  REPORT_AVAILABLE:       "report_available",
  QUEUE_UPDATE:           "queue_update",
  SYSTEM:                 "system",
};

export const REPORT_TYPES = {
  LAB:       "lab",
  RADIOLOGY: "radiology",
  PATHOLOGY: "pathology",
  DISCHARGE: "discharge_summary",
  OTHER:     "other",
};

export const PAGINATION = {
  DEFAULT_PAGE:     1,
  DEFAULT_LIMIT:    10,
  LIMIT_OPTIONS:    [10, 25, 50, 100],
};

export const FILE_LIMITS = {
  MAX_SIZE_MB:       10,
  MAX_SIZE_BYTES:    10 * 1024 * 1024,
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp"],
  ALLOWED_DOC_TYPES:   ["application/pdf", "image/jpeg", "image/png"],
};

export const CACHE_KEYS = {
  USER_PROFILE:  "user_profile",
  APPOINTMENTS:  "appointments",
  NOTIFICATIONS: "notifications",
  QUEUE:         "queue_state",
};

export const LOCAL_STORAGE_KEYS = {
  THEME:          "pulseos_theme",
  LANG:           "pulseos_lang",
  SIDEBAR_STATE:  "pulseos_sidebar",
};

export const DATE_FORMATS = {
  DISPLAY:       "DD MMM YYYY",
  DISPLAY_TIME:  "DD MMM YYYY, hh:mm A",
  API:           "YYYY-MM-DD",
  TIME_ONLY:     "hh:mm A",
};
