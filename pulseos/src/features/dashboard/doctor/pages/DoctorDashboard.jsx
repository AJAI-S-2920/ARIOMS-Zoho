import { motion } from "framer-motion";
import {
  RiUserHeartLine, RiCalendarCheckLine, RiCapsuleLine,
  RiBarChartBoxLine, RiHeartPulseLine, RiTimeLine,
  RiArrowRightLine, RiCheckboxCircleLine, RiUserLine,
  RiStethoscopeLine,
} from "react-icons/ri";
import DashboardLayout from "../../../../components/layout/DashboardLayout";
import StatCard from "../../../../components/ui/StatCard";
import { PATHS } from "../../../../routes/paths";
import { Link } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import { formatDate, formatTime } from "../../../../utils/formatters";

const NAV_ITEMS = [
  { path: PATHS.DOCTOR_DASHBOARD,     label: "Dashboard",     icon: RiHeartPulseLine    },
  { path: PATHS.DOCTOR_APPOINTMENTS,  label: "Appointments",  icon: RiCalendarCheckLine, badge: "8" },
  { path: PATHS.DOCTOR_PATIENTS,      label: "My Patients",   icon: RiUserHeartLine     },
  { path: PATHS.DOCTOR_PRESCRIPTIONS, label: "Prescriptions", icon: RiCapsuleLine       },
  { path: "/doctor/profile",          label: "Profile",       icon: RiUserLine          },
];

const TODAY_QUEUE = [
  { id: 1, token: "T-001", name: "Arjun Patel",     age: 34, reason: "Follow-up – Hypertension",     time: "09:00 AM", status: "completed" },
  { id: 2, token: "T-002", name: "Meera Krishnan",  age: 28, reason: "Skin rash consultation",       time: "09:30 AM", status: "completed" },
  { id: 3, token: "T-003", name: "Suresh Babu",     age: 52, reason: "Chest pain evaluation",        time: "10:00 AM", status: "in_room"   },
  { id: 4, token: "T-004", name: "Priya Nair",      age: 41, reason: "Diabetes review",              time: "10:30 AM", status: "waiting"   },
  { id: 5, token: "T-005", name: "Karthik Rajan",   age: 19, reason: "Fever and cold",               time: "11:00 AM", status: "waiting"   },
];

const RECENT_PATIENTS = [
  { id: 1, name: "Arjun Patel",    age: 34, condition: "Hypertension",    lastVisit: "2026-07-28", bloodGroup: "O+" },
  { id: 2, name: "Lakshmi Devi",  age: 60, condition: "Type 2 Diabetes", lastVisit: "2026-07-25", bloodGroup: "A+" },
  { id: 3, name: "Rahul Gupta",   age: 45, condition: "Asthma",          lastVisit: "2026-07-22", bloodGroup: "B+" },
];

const STATUS_STYLE = {
  completed: { cls: "badge-success",  label: "Done"     },
  in_room:   { cls: "badge-primary",  label: "In Room"  },
  waiting:   { cls: "badge-amber",    label: "Waiting"  },
  cancelled: { cls: "badge-danger",   label: "Cancelled"},
};

export default function DoctorDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="doctor">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                Good morning, {user?.name?.split(" ")[0]} 👨‍⚕️
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
                {formatDate(new Date())} · You have <span className="text-violet-500 font-semibold">8 appointments</span> today
              </p>
            </div>
            <Link to={PATHS.DOCTOR_APPOINTMENTS} className="btn-primary self-start sm:self-auto"
              style={{ background: "linear-gradient(135deg,#7c3aed,#6d28d9)" }}>
              <RiCalendarCheckLine /> Today's Schedule
            </Link>
          </div>
        </motion.div>

        {/* KPI Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={RiCalendarCheckLine} label="Today's Appointments" value="8"    change={12}  color="violet"  index={0} />
          <StatCard icon={RiUserHeartLine}     label="Total Patients"       value="142"  change={5}   color="primary" index={1} />
          <StatCard icon={RiCheckboxCircleLine} label="Completed Today"     value="2"    change={0}   color="success" index={2} />
          <StatCard icon={RiTimeLine}           label="Avg Consult (min)"   value="14"   change={-8}  changeLabel="faster than last week" color="amber" index={3} />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* Today's Queue */}
          <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-2xl
            border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="font-bold text-slate-900 dark:text-white text-base">Today's Patient Queue</h2>
                <p className="text-xs text-slate-400 mt-0.5">2 completed · 1 in room · 5 waiting</p>
              </div>
              <Link to={PATHS.DOCTOR_APPOINTMENTS}
                className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1">
                Full schedule <RiArrowRightLine />
              </Link>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-800">
              {TODAY_QUEUE.map((patient, i) => {
                const s = STATUS_STYLE[patient.status];
                return (
                  <motion.div key={patient.id}
                    initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    className={`flex items-center gap-4 px-5 py-3.5 transition-colors
                      ${patient.status === "in_room" ? "bg-violet-50/50 dark:bg-violet-950/20" : "hover:bg-slate-50 dark:hover:bg-slate-800/50"}`}>
                    {/* Token */}
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800
                      flex flex-col items-center justify-center shrink-0">
                      <span className="text-2xs text-slate-400 font-medium">Token</span>
                      <span className="text-xs font-black text-slate-700 dark:text-slate-200">{patient.token}</span>
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">{patient.name}
                        <span className="text-slate-400 font-normal ml-1">· {patient.age}y</span>
                      </div>
                      <div className="text-xs text-slate-400 truncate">{patient.reason}</div>
                    </div>
                    <div className="text-right shrink-0 hidden sm:block">
                      <div className="text-xs text-slate-500">{patient.time}</div>
                    </div>
                    <span className={`badge ${s.cls} shrink-0`}>{s.label}</span>
                    {patient.status === "waiting" && (
                      <button className="text-xs px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-medium transition-colors shrink-0">
                        Call
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Quick stats sidebar */}
          <div className="space-y-4">
            {/* Current patient card */}
            <div className="bg-gradient-to-br from-violet-600 to-violet-700 rounded-2xl p-5 text-white shadow-lg">
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-50" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>
                <span className="text-xs font-semibold text-violet-200 uppercase tracking-wider">Currently In Room</span>
              </div>
              <div className="text-lg font-black mb-1">Suresh Babu</div>
              <div className="text-violet-200 text-sm mb-3">52y · Token T-003</div>
              <div className="text-sm text-violet-100 bg-white/10 rounded-lg px-3 py-2">
                Chest pain evaluation
              </div>
              <button className="mt-4 w-full py-2 rounded-xl bg-white text-violet-700 font-bold text-sm hover:bg-violet-50 transition-colors">
                Complete & Call Next
              </button>
            </div>

            {/* Weekly stats */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5
              border border-slate-100 dark:border-slate-800 shadow-card">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4">This Week</h3>
              {[
                { label: "Patients Seen",     value: 38,  max: 50, color: "bg-violet-500" },
                { label: "Prescriptions",     value: 24,  max: 50, color: "bg-primary-500" },
                { label: "Avg Rating",        value: 4.8, max: 5,  color: "bg-success-500", isRating: true },
              ].map((stat) => (
                <div key={stat.label} className="mb-3">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">{stat.label}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {stat.isRating ? `⭐ ${stat.value}` : stat.value}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${(stat.value / stat.max) * 100}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className={`h-full rounded-full ${stat.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Patients */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl
          border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">Recent Patients</h2>
            <Link to={PATHS.DOCTOR_PATIENTS}
              className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1">
              All patients <RiArrowRightLine />
            </Link>
          </div>
          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {RECENT_PATIENTS.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 + i * 0.06 }}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="w-9 h-9 rounded-full bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center text-violet-600 dark:text-violet-400 font-bold text-sm shrink-0">
                  {p.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{p.name}
                    <span className="text-slate-400 font-normal ml-1">· {p.age}y · {p.bloodGroup}</span>
                  </div>
                  <div className="text-xs text-slate-400">{p.condition}</div>
                </div>
                <div className="text-xs text-slate-400 shrink-0">Last: {formatDate(p.lastVisit)}</div>
                <button className="text-xs px-3 py-1.5 rounded-lg border border-violet-200 dark:border-violet-800 text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950/30 font-medium transition-colors shrink-0">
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
