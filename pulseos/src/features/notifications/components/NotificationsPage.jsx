import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiBellLine, RiCalendarCheckLine, RiListOrdered,
  RiCapsuleLine, RiFileTextLine, RiSettings3Line,
  RiCheckboxCircleLine, RiDeleteBinLine, RiHeartPulseLine,
  RiUserLine,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { useAuth } from "../../../context/AuthContext";
import { timeAgo } from "../../../utils/formatters";

const buildNavItems = (role) => {
  const map = {
    patient:      [{ path: PATHS.PATIENT_DASHBOARD,   label: "Dashboard",     icon: RiHeartPulseLine }, { path: PATHS.NOTIFICATIONS, label: "Notifications", icon: RiBellLine }],
    doctor:       [{ path: PATHS.DOCTOR_DASHBOARD,    label: "Dashboard",     icon: RiHeartPulseLine }, { path: PATHS.NOTIFICATIONS, label: "Notifications", icon: RiBellLine }],
    receptionist: [{ path: PATHS.RECEPTION_DASHBOARD, label: "Dashboard",     icon: RiHeartPulseLine }, { path: PATHS.NOTIFICATIONS, label: "Notifications", icon: RiBellLine }],
    admin:        [{ path: PATHS.ADMIN_DASHBOARD,     label: "Dashboard",     icon: RiHeartPulseLine }, { path: PATHS.NOTIFICATIONS, label: "Notifications", icon: RiBellLine }],
  };
  return map[role] || map.patient;
};

const NOTIF_TYPE_STYLE = {
  appointment_confirmed:  { icon: RiCalendarCheckLine, bg: "bg-success-50 dark:bg-success-950/30",  text: "text-success-500"  },
  appointment_reminder:   { icon: RiCalendarCheckLine, bg: "bg-primary-50 dark:bg-primary-950/30",  text: "text-primary-500"  },
  appointment_cancelled:  { icon: RiCalendarCheckLine, bg: "bg-red-50 dark:bg-red-950/30",          text: "text-red-500"      },
  queue_update:           { icon: RiListOrdered,       bg: "bg-amber-50 dark:bg-amber-950/30",      text: "text-amber-500"    },
  prescription_ready:     { icon: RiCapsuleLine,       bg: "bg-violet-50 dark:bg-violet-950/30",    text: "text-violet-500"   },
  report_available:       { icon: RiFileTextLine,      bg: "bg-cyan-50 dark:bg-cyan-950/30",        text: "text-cyan-500"     },
  system:                 { icon: RiSettings3Line,     bg: "bg-slate-50 dark:bg-slate-800",         text: "text-slate-500"    },
};

const INITIAL_NOTIFS = [
  { id: 1,  type: "appointment_confirmed", title: "Appointment Confirmed",       body: "Your appointment with Dr. Ananya Sharma on 2 Aug at 10:30 AM has been confirmed.",  time: new Date(Date.now() - 5  * 60000),  read: false },
  { id: 2,  type: "queue_update",          title: "Your Token is Coming Up",     body: "You are 2 tokens away. Please proceed to the reception area at Dr. Mehta's clinic.", time: new Date(Date.now() - 18 * 60000),  read: false },
  { id: 3,  type: "prescription_ready",   title: "New Prescription Issued",     body: "Dr. Ananya Sharma has issued a new prescription for Amlodipine 5mg.",                time: new Date(Date.now() - 2  * 3600000), read: false },
  { id: 4,  type: "appointment_reminder", title: "Appointment Tomorrow",        body: "Reminder: You have an appointment with Dr. Rajan Mehta tomorrow at 3:00 PM.",        time: new Date(Date.now() - 4  * 3600000), read: true  },
  { id: 5,  type: "report_available",     title: "Lab Report Available",        body: "Your CBC Blood Test result from 20 Jul is now available. Tap to view.",              time: new Date(Date.now() - 8  * 3600000), read: true  },
  { id: 6,  type: "appointment_cancelled",title: "Appointment Cancelled",       body: "Your appointment on 15 Jul with Dr. Pillai has been cancelled. Please reschedule.",  time: new Date(Date.now() - 24 * 3600000), read: true  },
  { id: 7,  type: "system",               title: "PulseOS Maintenance Notice",  body: "Scheduled maintenance on 31 Jul from 2 AM – 4 AM IST. Services will be unavailable.", time: new Date(Date.now() - 2 * 86400000), read: true  },
  { id: 8,  type: "appointment_confirmed",title: "Walk-in Registered",          body: "Walk-in patient Karthik Rajan has been added to Dr. Sharma's queue as Token T-009.", time: new Date(Date.now() - 3 * 86400000), read: true  },
];

const FILTER_TABS = [
  { id: "all",    label: "All"             },
  { id: "unread", label: "Unread"          },
  { id: "appointment_confirmed",  label: "Appointments" },
  { id: "queue_update",           label: "Queue"        },
  { id: "prescription_ready",     label: "Prescriptions"},
  { id: "report_available",       label: "Reports"      },
];

export default function NotificationsPage() {
  const { user } = useAuth();
  const role = user?.role || "patient";

  const [notifications, setNotifications] = useState(INITIAL_NOTIFS);
  const [filter, setFilter] = useState("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filtered = notifications.filter((n) => {
    if (filter === "all")    return true;
    if (filter === "unread") return !n.read;
    return n.type === filter;
  });

  function markRead(id) {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  }

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function deleteNotif(id) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  function clearAll() {
    setNotifications([]);
  }

  return (
    <DashboardLayout navItems={buildNavItems(role)} role={role}>
      <div className="p-6 max-w-3xl mx-auto space-y-6">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              Notifications
              {unreadCount > 0 && (
                <span className="text-sm font-bold px-2 py-0.5 rounded-full bg-primary-500 text-white">{unreadCount}</span>
              )}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}` : "All caught up!"}
            </p>
          </div>
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <button onClick={markAllRead}
                className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700
                  text-slate-600 dark:text-slate-300 hover:border-primary-300 transition-colors font-medium">
                Mark all read
              </button>
            )}
            {notifications.length > 0 && (
              <button onClick={clearAll}
                className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700
                  text-slate-500 hover:text-red-500 hover:border-red-200 dark:hover:border-red-800 transition-colors font-medium">
                Clear all
              </button>
            )}
          </div>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => (
            <button key={tab.id} onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all
                ${filter === tab.id
                  ? "bg-primary-600 text-white"
                  : "bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-primary-300"
                }`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Notifications list */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center px-6">
              <div className="w-14 h-14 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-4">
                <RiBellLine className="text-2xl text-slate-300 dark:text-slate-600" />
              </div>
              <p className="text-slate-400 text-sm">No notifications here.</p>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {filtered.map((notif, i) => {
                const style = NOTIF_TYPE_STYLE[notif.type] || NOTIF_TYPE_STYLE.system;
                const Icon  = style.icon;
                return (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0, padding: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.04 }}
                    onClick={() => markRead(notif.id)}
                    className={`flex items-start gap-4 px-5 py-4 border-b border-slate-50 dark:border-slate-800
                      last:border-0 transition-colors cursor-pointer group
                      ${!notif.read ? "bg-primary-50/40 dark:bg-primary-950/10" : "hover:bg-slate-50 dark:hover:bg-slate-800/50"}`}
                  >
                    {/* Icon */}
                    <div className={`w-10 h-10 rounded-xl ${style.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                      <Icon className={`text-base ${style.text}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className={`text-sm font-semibold ${!notif.read ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-200"}`}>
                          {notif.title}
                          {!notif.read && <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-500 ml-2 mb-0.5" />}
                        </span>
                        <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">{timeAgo(notif.time)}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{notif.body}</p>
                    </div>

                    {/* Delete */}
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteNotif(notif.id); }}
                      className="p-1.5 rounded-lg text-slate-300 dark:text-slate-700
                        hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30
                        opacity-0 group-hover:opacity-100 transition-all shrink-0"
                      aria-label="Delete notification"
                    >
                      <RiDeleteBinLine className="text-sm" />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
        </div>

        {/* Footer note */}
        {notifications.length > 0 && (
          <p className="text-center text-xs text-slate-400">
            Notifications are delivered via Zoho Catalyst Notifications service. Older than 30 days are auto-archived.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}
