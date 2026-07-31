import { motion } from "framer-motion";
import {
  RiCalendarCheckLine, RiFileTextLine, RiCapsuleLine,
  RiQrCodeLine, RiTimeLine, RiHeartPulseLine,
  RiArrowRightLine, RiCheckboxCircleLine, RiAlertLine,
} from "react-icons/ri";
import DashboardLayout from "../../../../components/layout/DashboardLayout";
import StatCard from "../../../../components/ui/StatCard";
import { PATHS } from "../../../../routes/paths";
import { Link } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import { formatDate } from "../../../../utils/formatters";

const NAV_ITEMS = [
  { path: PATHS.PATIENT_DASHBOARD,     label: "Dashboard",     icon: RiHeartPulseLine    },
  { path: PATHS.PATIENT_APPOINTMENTS,  label: "Appointments",  icon: RiCalendarCheckLine, badge: "2" },
  { path: PATHS.PATIENT_REPORTS,       label: "Reports",       icon: RiFileTextLine      },
  { path: PATHS.PATIENT_PRESCRIPTIONS, label: "Prescriptions", icon: RiCapsuleLine       },
  { path: PATHS.PATIENT_QR_CARD,       label: "Emergency Card",icon: RiQrCodeLine        },
  { path: "/patient/profile",          label: "Profile",       icon: RiTimeLine          },
];

const UPCOMING_APPOINTMENTS = [
  { id: 1, doctor: "Dr. Ananya Sharma",   specialty: "Cardiologist",    date: "2026-08-02", time: "10:30 AM", status: "confirmed" },
  { id: 2, doctor: "Dr. Rajan Mehta",     specialty: "Dermatologist",   date: "2026-08-08", time: "03:00 PM", status: "pending"   },
];

const RECENT_REPORTS = [
  { id: 1, name: "CBC Blood Test",         date: "2026-07-20", type: "Lab",       status: "normal"   },
  { id: 2, name: "Chest X-Ray",            date: "2026-07-15", type: "Radiology", status: "reviewed" },
  { id: 3, name: "Lipid Profile",          date: "2026-07-10", type: "Lab",       status: "abnormal" },
];

const ACTIVE_PRESCRIPTIONS = [
  { id: 1, drug: "Amlodipine 5mg",      instructions: "Once daily after breakfast", refillsLeft: 2 },
  { id: 2, drug: "Atorvastatin 10mg",   instructions: "Once daily at bedtime",      refillsLeft: 1 },
];

const STATUS_BADGE = {
  confirmed: "badge-success",
  pending:   "badge-amber",
  cancelled: "badge-danger",
  normal:    "badge-success",
  reviewed:  "badge-primary",
  abnormal:  "badge-danger",
};

export default function PatientDashboard() {
  const { user } = useAuth();
  const today = formatDate(new Date());

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="patient">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                Good morning, {user?.name?.split(" ")[0]} 👋
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{today} · Your health overview</p>
            </div>
            <Link to={PATHS.PATIENT_QR_CARD}
              className="btn-primary self-start sm:self-auto">
              <RiQrCodeLine /> Emergency Card
            </Link>
          </div>
        </motion.div>

        {/* Health alert */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="flex items-start gap-3 px-4 py-3 rounded-xl
            bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
          <RiAlertLine className="text-amber-500 text-lg shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800 dark:text-amber-300">
            <span className="font-semibold">Reminder:</span> Your Lipid Profile result on 10 Jul marked one value as abnormal. Please consult Dr. Sharma at your next visit.
          </p>
        </motion.div>

        {/* KPI Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={RiCalendarCheckLine} label="Upcoming Appointments" value="2"    change={0}  color="primary" index={0} />
          <StatCard icon={RiFileTextLine}      label="Medical Reports"       value="12"   change={8}  color="success" index={1} />
          <StatCard icon={RiCapsuleLine}       label="Active Prescriptions"  value="2"    change={0}  color="violet"  index={2} />
          <StatCard icon={RiHeartPulseLine}    label="Health Score"          value="82%"  change={3}  changeLabel="vs last month" color="amber" index={3} />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* Upcoming Appointments */}
          <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-2xl
            border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-bold text-slate-900 dark:text-white text-base">Upcoming Appointments</h2>
              <Link to={PATHS.PATIENT_APPOINTMENTS}
                className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                View all <RiArrowRightLine />
              </Link>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-800">
              {UPCOMING_APPOINTMENTS.map((appt, i) => (
                <motion.div key={appt.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.08 }}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/40 flex items-center justify-center shrink-0">
                    <RiCalendarCheckLine className="text-primary-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{appt.doctor}</div>
                    <div className="text-xs text-slate-400">{appt.specialty}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-200">{formatDate(appt.date)}</div>
                    <div className="text-xs text-slate-400">{appt.time}</div>
                  </div>
                  <span className={`badge ${STATUS_BADGE[appt.status]} capitalize shrink-0`}>{appt.status}</span>
                </motion.div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-slate-50 dark:border-slate-800">
              <Link to={PATHS.PATIENT_APPOINTMENTS} className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline flex items-center gap-1">
                + Book new appointment
              </Link>
            </div>
          </div>

          {/* Active Prescriptions */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl
            border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-bold text-slate-900 dark:text-white text-base">Active Prescriptions</h2>
              <Link to={PATHS.PATIENT_PRESCRIPTIONS}
                className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                View all <RiArrowRightLine />
              </Link>
            </div>
            <div className="p-5 space-y-4">
              {ACTIVE_PRESCRIPTIONS.map((rx, i) => (
                <motion.div key={rx.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-950/40 flex items-center justify-center shrink-0">
                      <RiCapsuleLine className="text-violet-500 text-sm" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">{rx.drug}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{rx.instructions}</div>
                      <div className="text-xs text-slate-400 mt-1.5">
                        Refills remaining: <span className={`font-semibold ${rx.refillsLeft <= 1 ? "text-amber-500" : "text-success-500"}`}>{rx.refillsLeft}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl
          border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">Recent Medical Reports</h2>
            <Link to={PATHS.PATIENT_REPORTS}
              className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
              View all <RiArrowRightLine />
            </Link>
          </div>
          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {RECENT_REPORTS.map((report, i) => (
              <motion.div key={report.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 + i * 0.06 }}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  <RiFileTextLine className="text-slate-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-900 dark:text-white">{report.name}</div>
                  <div className="text-xs text-slate-400">{report.type} · {formatDate(report.date)}</div>
                </div>
                <span className={`badge ${STATUS_BADGE[report.status]} capitalize`}>{report.status}</span>
                <button className="text-xs text-primary-600 dark:text-primary-400 font-medium hover:underline shrink-0">
                  View
                </button>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
