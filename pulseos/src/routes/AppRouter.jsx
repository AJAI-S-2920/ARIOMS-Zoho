import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { PATHS } from "./paths";
import ProtectedRoute from "./ProtectedRoute";
import PageLoader from "../components/feedback/PageLoader";

// ─── Public ──────────────────────────────────────────────────────────────────
const LandingPage  = lazy(() => import("../features/landing/pages/LandingPage"));
const LoginPage    = lazy(() => import("../features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("../features/auth/pages/RegisterPage"));
const ForgotPasswordPage = lazy(() => import("../features/auth/pages/ForgotPasswordPage"));
const NotFoundPage = lazy(() => import("../components/feedback/NotFoundPage"));

// ─── Patient ─────────────────────────────────────────────────────────────────
const PatientDashboard    = lazy(() => import("../features/dashboard/patient/pages/PatientDashboard"));
const PatientAppointments = lazy(() => import("../features/appointments/pages/PatientAppointments"));
const PatientReports      = lazy(() => import("../features/reports/pages/PatientReports"));
const PatientPrescriptions= lazy(() => import("../features/prescriptions/pages/PatientPrescriptions"));
const EmergencyQRCard     = lazy(() => import("../features/emergency-qr/pages/EmergencyQRCard"));

// ─── Doctor ──────────────────────────────────────────────────────────────────
const DoctorDashboard     = lazy(() => import("../features/dashboard/doctor/pages/DoctorDashboard"));
const DoctorAppointments  = lazy(() => import("../features/appointments/pages/DoctorAppointments"));
const DoctorPatients      = lazy(() => import("../features/dashboard/doctor/pages/DoctorPatients"));
const DoctorPrescriptions = lazy(() => import("../features/prescriptions/pages/DoctorPrescriptions"));

// ─── Receptionist ────────────────────────────────────────────────────────────
const ReceptionDashboard  = lazy(() => import("../features/dashboard/receptionist/pages/ReceptionDashboard"));
const QueuePage           = lazy(() => import("../features/queue/pages/QueuePage"));
const ReceptionAppointments = lazy(() => import("../features/appointments/pages/ReceptionAppointments"));

// ─── Admin ───────────────────────────────────────────────────────────────────
const AdminDashboard      = lazy(() => import("../features/dashboard/admin/pages/AdminDashboard"));
const AdminUsers          = lazy(() => import("../features/dashboard/admin/pages/AdminUsers"));
const AdminAnalytics      = lazy(() => import("../features/analytics/pages/AnalyticsDashboard"));
const AdminSettings       = lazy(() => import("../features/settings/pages/SettingsPage"));

// ─── Shared ──────────────────────────────────────────────────────────────────
const ProfilePage         = lazy(() => import("../features/profile/pages/ProfilePage"));
const NotificationsPage   = lazy(() => import("../features/notifications/components/NotificationsPage"));
const SearchPage          = lazy(() => import("../features/search/components/SearchPage"));

export default function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ── Public ── */}
        <Route path={PATHS.LANDING}    element={<LandingPage />} />
        <Route path={PATHS.LOGIN}      element={<LoginPage />} />
        <Route path={PATHS.REGISTER}   element={<RegisterPage />} />
        <Route path={PATHS.FORGOT_PWD} element={<ForgotPasswordPage />} />

        {/* ── Patient ── */}
        <Route path={PATHS.PATIENT_DASHBOARD}     element={<ProtectedRoute roles={["patient"]}><PatientDashboard /></ProtectedRoute>} />
        <Route path={PATHS.PATIENT_APPOINTMENTS}  element={<ProtectedRoute roles={["patient"]}><PatientAppointments /></ProtectedRoute>} />
        <Route path={PATHS.PATIENT_REPORTS}       element={<ProtectedRoute roles={["patient"]}><PatientReports /></ProtectedRoute>} />
        <Route path={PATHS.PATIENT_PRESCRIPTIONS} element={<ProtectedRoute roles={["patient"]}><PatientPrescriptions /></ProtectedRoute>} />
        <Route path={PATHS.PATIENT_QR_CARD}       element={<ProtectedRoute roles={["patient"]}><EmergencyQRCard /></ProtectedRoute>} />

        {/* ── Doctor ── */}
        <Route path={PATHS.DOCTOR_DASHBOARD}     element={<ProtectedRoute roles={["doctor"]}><DoctorDashboard /></ProtectedRoute>} />
        <Route path={PATHS.DOCTOR_APPOINTMENTS}  element={<ProtectedRoute roles={["doctor"]}><DoctorAppointments /></ProtectedRoute>} />
        <Route path={PATHS.DOCTOR_PATIENTS}      element={<ProtectedRoute roles={["doctor"]}><DoctorPatients /></ProtectedRoute>} />
        <Route path={PATHS.DOCTOR_PRESCRIPTIONS} element={<ProtectedRoute roles={["doctor"]}><DoctorPrescriptions /></ProtectedRoute>} />

        {/* ── Receptionist ── */}
        <Route path={PATHS.RECEPTION_DASHBOARD}    element={<ProtectedRoute roles={["receptionist"]}><ReceptionDashboard /></ProtectedRoute>} />
        <Route path={PATHS.RECEPTION_QUEUE}        element={<ProtectedRoute roles={["receptionist"]}><QueuePage /></ProtectedRoute>} />
        <Route path={PATHS.RECEPTION_APPOINTMENTS} element={<ProtectedRoute roles={["receptionist"]}><ReceptionAppointments /></ProtectedRoute>} />

        {/* ── Admin ── */}
        <Route path={PATHS.ADMIN_DASHBOARD} element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
        <Route path={PATHS.ADMIN_USERS}     element={<ProtectedRoute roles={["admin"]}><AdminUsers /></ProtectedRoute>} />
        <Route path={PATHS.ADMIN_ANALYTICS} element={<ProtectedRoute roles={["admin"]}><AdminAnalytics /></ProtectedRoute>} />
        <Route path={PATHS.ADMIN_SETTINGS}  element={<ProtectedRoute roles={["admin"]}><AdminSettings /></ProtectedRoute>} />

        {/* ── Shared ── */}
        <Route path={PATHS.NOTIFICATIONS} element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
        <Route path={PATHS.SEARCH}        element={<ProtectedRoute><SearchPage /></ProtectedRoute>} />
        <Route path={PATHS.SETTINGS}      element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
        <Route path="/patient/profile"    element={<ProtectedRoute roles={["patient"]}><ProfilePage /></ProtectedRoute>} />
        <Route path="/doctor/profile"     element={<ProtectedRoute roles={["doctor"]}><ProfilePage /></ProtectedRoute>} />
        <Route path="/reception/profile"  element={<ProtectedRoute roles={["receptionist"]}><ProfilePage /></ProtectedRoute>} />
        <Route path="/admin/profile"      element={<ProtectedRoute roles={["admin"]}><ProfilePage /></ProtectedRoute>} />

        {/* ── 404 ── */}
        <Route path={PATHS.NOT_FOUND} element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
