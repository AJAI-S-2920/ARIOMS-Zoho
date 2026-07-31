import { useState } from "react";
import { motion } from "framer-motion";
import {
  RiUserAddLine, RiListOrdered, RiCalendarCheckLine,
  RiHeartPulseLine, RiUserLine, RiTimeLine, RiArrowRightLine,
  RiPhoneLine, RiBellLine, RiCheckLine,
} from "react-icons/ri";
import DashboardLayout from "../../../../components/layout/DashboardLayout";
import StatCard from "../../../../components/ui/StatCard";
import { PATHS } from "../../../../routes/paths";
import { Link } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import { formatDate, formatTime } from "../../../../utils/formatters";

const NAV_ITEMS = [
  { path: PATHS.RECEPTION_DASHBOARD,    label: "Dashboard",     icon: RiHeartPulseLine    },
  { path: PATHS.RECEPTION_QUEUE,        label: "Live Queue",    icon: RiListOrdered, badge: "12" },
  { path: PATHS.RECEPTION_APPOINTMENTS, label: "Appointments",  icon: RiCalendarCheckLine },
  { path: "/reception/profile",         label: "Profile",       icon: RiUserLine          },
];

const LIVE_QUEUE = [
  { token: "T-001", name: "Arjun Patel",    doctor: "Dr. Sharma",  status: "in_room",  waitMin: 0  },
  { token: "T-002", name: "Meera K.",       doctor: "Dr. Mehta",   status: "waiting",  waitMin: 5  },
  { token: "T-003", name: "Suresh Babu",    doctor: "Dr. Sharma",  status: "waiting",  waitMin: 18 },
  { token: "T-004", name: "Priya Nair",     doctor: "Dr. Iyer",    status: "waiting",  waitMin: 31 },
  { token: "T-005", name: "Karthik Rajan",  doctor: "Dr. Mehta",   status: "waiting",  waitMin: 44 },
];

const TODAYS_APPOINTMENTS = [
  { id: 1, time: "10:00 AM", name: "Suresh Babu",   doctor: "Dr. Sharma",  status: "confirmed" },
  { id: 2, time: "10:30 AM", name: "Priya Nair",    doctor: "Dr. Iyer",    status: "confirmed" },
  { id: 3, time: "11:00 AM", name: "Karthik Rajan", doctor: "Dr. Mehta",   status: "pending"   },
  { id: 4, time: "11:30 AM", name: "Anjali Singh",  doctor: "Dr. Sharma",  status: "confirmed" },
  { id: 5, time: "02:00 PM", name: "Mohan Kumar",   doctor: "Dr. Iyer",    status: "confirmed" },
];

const STATUS_BADGE = {
  in_room:   { cls: "badge-primary",  label: "In Room"  },
  waiting:   { cls: "badge-amber",    label: "Waiting"  },
  confirmed: { cls: "badge-success",  label: "Confirmed"},
  pending:   { cls: "badge-amber",    label: "Pending"  },
  completed: { cls: "badge-success",  label: "Done"     },
};

export default function ReceptionDashboard() {
  const { user } = useAuth();
  const [called, setCalled] = useState(new Set());

  function callNext(token) {
    setCalled((s) => new Set(s).add(token));
  }

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="receptionist">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                Reception Desk 🏥
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
                {formatDate(new Date())} · <span className="text-amber-500 font-semibold">12 patients</span> in queue right now
              </p>
            </div>
            <div className="flex gap-3">
              <Link to={PATHS.RECEPTION_APPOINTMENTS}
                className="btn-secondary self-start sm:self-auto text-sm">
                <RiCalendarCheckLine /> Appointments
              </Link>
              <button className="btn-primary self-start sm:self-auto text-sm"
                style={{ background: "linear-gradient(135deg,#d97706,#b45309)" }}>
                <RiUserAddLine /> Walk-in Patient
              </button>
            </div>
          </div>
        </motion.div>

        {/* KPI Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={RiListOrdered}       label="In Queue Now"       value="12"  change={0}   color="amber"   index={0} />
          <StatCard icon={RiCalendarCheckLine} label="Today's Bookings"   value="28"  change={4}   color="primary" index={1} />
          <StatCard icon={RiTimeLine}          label="Avg Wait (min)"     value="18"  change={-12} changeLabel="vs yesterday" color="success" index={2} />
          <StatCard icon={RiCheckLine}         label="Checked In Today"   value="16"  change={7}   color="violet"  index={3} />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* Live Queue */}
          <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-2xl
            border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success-400" />
                </span>
                <h2 className="font-bold text-slate-900 dark:text-white text-base">Live Queue</h2>
              </div>
              <Link to={PATHS.RECEPTION_QUEUE}
                className="text-xs font-medium text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1">
                Full queue view <RiArrowRightLine />
              </Link>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-800">
              {LIVE_QUEUE.map((entry, i) => {
                const s = STATUS_BADGE[entry.status];
                const isCalled = called.has(entry.token);
                return (
                  <motion.div key={entry.token}
                    initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    className={`flex items-center gap-4 px-5 py-3.5 transition-colors
                      ${entry.status === "in_room" ? "bg-primary-50/50 dark:bg-primary-950/20" : "hover:bg-slate-50 dark:hover:bg-slate-800/50"}`}>
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center shrink-0">
                      <span className="text-2xs text-slate-400">Token</span>
                      <span className="text-xs font-black text-slate-700 dark:text-white">{entry.token}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">{entry.name}</div>
                      <div className="text-xs text-slate-400">{entry.doctor}</div>
                    </div>
                    {entry.status === "waiting" && (
                      <div className="text-right shrink-0 hidden sm:block">
                        <div className={`text-xs font-bold ${entry.waitMin > 30 ? "text-red-500" : entry.waitMin > 15 ? "text-amber-500" : "text-success-500"}`}>
                          {entry.waitMin}m waiting
                        </div>
                      </div>
                    )}
                    <span className={`badge ${s.cls} shrink-0`}>{s.label}</span>
                    {entry.status === "waiting" && !isCalled && (
                      <button onClick={() => callNext(entry.token)}
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg
                          bg-amber-500 hover:bg-amber-400 text-white font-medium transition-colors shrink-0">
                        <RiPhoneLine className="text-xs" /> Call
                      </button>
                    )}
                    {isCalled && (
                      <span className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-400 font-medium shrink-0">
                        Called
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Today's appointment list */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl
            border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-bold text-slate-900 dark:text-white text-base">Today's Appointments</h2>
              <Link to={PATHS.RECEPTION_APPOINTMENTS}
                className="text-xs font-medium text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1">
                All <RiArrowRightLine />
              </Link>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-800 max-h-96 overflow-y-auto">
              {TODAYS_APPOINTMENTS.map((appt, i) => {
                const s = STATUS_BADGE[appt.status];
                return (
                  <motion.div key={appt.id}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400 w-16 shrink-0">{appt.time}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-white truncate">{appt.name}</div>
                      <div className="text-xs text-slate-400 truncate">{appt.doctor}</div>
                    </div>
                    <span className={`badge ${s.cls} shrink-0`}>{s.label}</span>
                  </motion.div>
                );
              })}
            </div>
            <div className="px-5 py-3 border-t border-slate-50 dark:border-slate-800">
              <button className="text-sm text-amber-600 dark:text-amber-400 font-medium hover:underline">
                + Add walk-in
              </button>
            </div>
          </div>
        </div>

        {/* Notification strip */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="flex items-center gap-3 px-5 py-3.5 rounded-xl
            bg-primary-50 dark:bg-primary-950/30 border border-primary-100 dark:border-primary-800/50">
          <RiBellLine className="text-primary-500 text-lg shrink-0" />
          <p className="text-sm text-primary-700 dark:text-primary-300">
            <span className="font-semibold">3 appointment reminders</span> sent automatically via Catalyst Notifications for tomorrow's bookings.
          </p>
        </motion.div>

      </div>
    </DashboardLayout>
  );
}
