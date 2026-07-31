import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiCalendarCheckLine, RiHeartPulseLine, RiUserHeartLine,
  RiCapsuleLine, RiUserLine, RiSearchLine,
  RiTimeLine, RiCheckboxCircleLine, RiCloseLine,
  RiVideoLine, RiMapPinLine, RiPhoneLine,
  RiStethoscopeLine, RiFileTextLine, RiArrowRightLine,
  RiCalendarLine, RiFilter3Line,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { formatDate, formatAge } from "../../../utils/formatters";

const NAV_ITEMS = [
  { path: PATHS.DOCTOR_DASHBOARD,     label: "Dashboard",     icon: RiHeartPulseLine    },
  { path: PATHS.DOCTOR_APPOINTMENTS,  label: "Appointments",  icon: RiCalendarCheckLine },
  { path: PATHS.DOCTOR_PATIENTS,      label: "My Patients",   icon: RiUserHeartLine     },
  { path: PATHS.DOCTOR_PRESCRIPTIONS, label: "Prescriptions", icon: RiCapsuleLine       },
  { path: "/doctor/profile",          label: "Profile",       icon: RiUserLine          },
];

const APPOINTMENTS = [
  { id:1,  name:"Arjun Patel",    age:34, dob:"1992-04-10", gender:"Male",   phone:"+91 98765 43210", reason:"Follow-up – Hypertension",   date:"2026-07-30", time:"09:00 AM", type:"in-person", status:"completed",  token:"T-001", notes:"BP 138/88. Continue Amlodipine. Recheck in 4 weeks." },
  { id:2,  name:"Meera Krishnan", age:28, dob:"1998-01-22", gender:"Female", phone:"+91 97654 32109", reason:"Skin rash consultation",      date:"2026-07-30", time:"09:30 AM", type:"in-person", status:"completed",  token:"T-002", notes:"Allergic contact dermatitis. Prescribed Betamethasone cream." },
  { id:3,  name:"Suresh Babu",    age:52, dob:"1974-09-05", gender:"Male",   phone:"+91 96543 21098", reason:"Chest pain evaluation",       date:"2026-07-30", time:"10:00 AM", type:"in-person", status:"in_progress",token:"T-003", notes:"" },
  { id:4,  name:"Priya Nair",     age:41, dob:"1985-03-18", gender:"Female", phone:"+91 95432 10987", reason:"Diabetes review",             date:"2026-07-30", time:"10:30 AM", type:"in-person", status:"confirmed",  token:"T-004", notes:"" },
  { id:5,  name:"Karthik Rajan",  age:19, dob:"2007-07-07", gender:"Male",   phone:"+91 94321 09876", reason:"Fever and cold",              date:"2026-07-30", time:"11:00 AM", type:"in-person", status:"confirmed",  token:"T-005", notes:"" },
  { id:6,  name:"Anjali Singh",   age:35, dob:"1991-11-30", gender:"Female", phone:"+91 93210 98765", reason:"Headache – follow-up",        date:"2026-07-30", time:"11:30 AM", type:"video",     status:"confirmed",  token:"T-006", notes:"" },
  { id:7,  name:"Mohan Kumar",    age:60, dob:"1966-02-14", gender:"Male",   phone:"+91 92109 87654", reason:"ECG review",                  date:"2026-07-30", time:"02:00 PM", type:"in-person", status:"pending",    token:"T-007", notes:"" },
  { id:8,  name:"Lakshmi Devi",   age:55, dob:"1971-08-20", gender:"Female", phone:"+91 91098 76543", reason:"Thyroid follow-up",           date:"2026-07-31", time:"09:00 AM", type:"in-person", status:"confirmed",  token:"—",    notes:"" },
  { id:9,  name:"Rajiv Menon",    age:47, dob:"1979-05-12", gender:"Male",   phone:"+91 90987 65432", reason:"Annual cardiac checkup",      date:"2026-07-31", time:"10:00 AM", type:"in-person", status:"confirmed",  token:"—",    notes:"" },
  { id:10, name:"Divya Rao",      age:30, dob:"1996-12-03", gender:"Female", phone:"+91 89876 54321", reason:"BP monitoring – new patient", date:"2026-07-28", time:"03:00 PM", type:"in-person", status:"completed",  token:"T-009",notes:"BP 142/90. Started Amlodipine 2.5mg. Follow-up in 2 weeks." },
];

const STATUS_STYLE = {
  confirmed:    { cls: "bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400",  dot:"bg-success-500",  label:"Confirmed"    },
  in_progress:  { cls: "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400", dot:"bg-primary-500",  label:"In Room"      },
  completed:    { cls: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",            dot:"bg-slate-400",    label:"Completed"    },
  pending:      { cls: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",         dot:"bg-amber-500",    label:"Pending"      },
  cancelled:    { cls: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",                 dot:"bg-red-500",      label:"Cancelled"    },
};

const AVATAR_COLORS = [
  "from-violet-500 to-violet-600","from-primary-500 to-primary-600",
  "from-success-500 to-success-600","from-amber-500 to-amber-600",
  "from-pink-500 to-pink-600","from-cyan-500 to-cyan-600",
];

// Detail drawer
function AppointmentDetail({ appt, onClose }) {
  const [notes, setNotes] = useState(appt.notes || "");
  const [saved, setSaved] = useState(false);

  function saveNotes() { setSaved(true); setTimeout(() => setSaved(false), 2000); }

  const ss   = STATUS_STYLE[appt.status];
  const grad = AVATAR_COLORS[appt.id % AVATAR_COLORS.length];

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-sm"
      onClick={onClose}>
      <motion.div initial={{ x:"100%" }} animate={{ x:0 }} exit={{ x:"100%" }}
        transition={{ type:"spring", stiffness:300, damping:30 }}
        className="h-full w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10">
          <h2 className="font-bold text-slate-900 dark:text-white text-base">Appointment Detail</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <RiCloseLine className="text-lg" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Patient card */}
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-white text-xl font-black shrink-0`}>
              {appt.name.charAt(0)}
            </div>
            <div>
              <div className="text-lg font-black text-slate-900 dark:text-white">{appt.name}</div>
              <div className="text-sm text-slate-400">{formatAge(appt.dob)} · {appt.gender}</div>
              <span className={`inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 text-xs font-semibold rounded-full ${ss.cls}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${ss.dot}`} />{ss.label}
              </span>
            </div>
          </div>

          {/* Appointment info */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-3">
            {[
              { icon: RiCalendarLine,    label:"Date",    val: formatDate(appt.date)   },
              { icon: RiTimeLine,        label:"Time",    val: appt.time               },
              { icon: appt.type==="video" ? RiVideoLine : RiMapPinLine, label:"Type", val: appt.type === "video" ? "Video Consultation" : "In-Person" },
              { icon: RiStethoscopeLine, label:"Reason",  val: appt.reason             },
              { icon: RiPhoneLine,       label:"Phone",   val: appt.phone              },
            ].map(({ icon:Icon, label, val }) => (
              <div key={label} className="flex items-center gap-3">
                <Icon className="text-slate-400 text-sm shrink-0 w-4" />
                <span className="text-xs text-slate-400 w-14 shrink-0">{label}</span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{val}</span>
              </div>
            ))}
          </div>

          {/* Doctor notes */}
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              Clinical Notes
            </label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={5}
              placeholder="Document diagnosis, observations, and treatment plan…"
              className="input-field resize-none w-full text-sm" />
            <div className="flex items-center justify-between mt-2">
              {saved && <span className="text-xs text-success-500 font-medium flex items-center gap-1"><RiCheckboxCircleLine/>Saved</span>}
              <div className="ml-auto flex gap-2">
                <button onClick={saveNotes} className="text-xs px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-colors">
                  Save Notes
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            {appt.type === "video" && appt.status === "confirmed" && (
              <button className="btn-primary w-full justify-center text-sm">
                <RiVideoLine /> Start Video Call
              </button>
            )}
            {appt.status === "confirmed" && (
              <button className="w-full py-2.5 rounded-xl text-sm font-semibold bg-success-50 dark:bg-success-950/30 text-success-700 dark:text-success-400 border border-success-200 dark:border-success-800 hover:bg-success-100 transition-colors">
                <RiCheckboxCircleLine className="inline mr-1.5" />Mark Complete
              </button>
            )}
            <button className="w-full py-2.5 rounded-xl text-sm font-semibold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-violet-300 transition-colors">
              <RiFileTextLine className="inline mr-1.5" />Write Prescription
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function DoctorAppointments() {
  const [filter,   setFilter]   = useState("today");
  const [search,   setSearch]   = useState("");
  const [selected, setSelected] = useState(null);

  const today = new Date().toISOString().split("T")[0];

  const filtered = APPOINTMENTS.filter((a) => {
    const isToday    = a.date === "2026-07-30";
    const isTomorrow = a.date === "2026-07-31";
    const isUpcoming = new Date(a.date) >= new Date(today);
    const matchFilter =
      filter === "today"    ? isToday    :
      filter === "tomorrow" ? isTomorrow :
      filter === "upcoming" ? isUpcoming :
      filter === "completed"? a.status === "completed" : true;
    const matchSearch = !search ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.reason.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  // Summary counts for today
  const todayCounts = {
    total:    APPOINTMENTS.filter(a => a.date === "2026-07-30").length,
    done:     APPOINTMENTS.filter(a => a.date === "2026-07-30" && a.status === "completed").length,
    inRoom:   APPOINTMENTS.filter(a => a.date === "2026-07-30" && a.status === "in_progress").length,
    waiting:  APPOINTMENTS.filter(a => a.date === "2026-07-30" && a.status === "confirmed").length,
  };

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="doctor">
      <div className="p-6 space-y-6 max-w-5xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">My Appointments</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Today: <span className="text-violet-500 font-semibold">{todayCounts.done} done</span> · <span className="text-primary-500 font-semibold">{todayCounts.inRoom} in room</span> · <span className="text-amber-500 font-semibold">{todayCounts.waiting} waiting</span>
            </p>
          </div>
        </motion.div>

        {/* Summary strip */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label:"Total Today",  val:todayCounts.total,  color:"text-slate-700 dark:text-white",   bg:"bg-white dark:bg-slate-900" },
            { label:"Completed",    val:todayCounts.done,   color:"text-success-600 dark:text-success-400", bg:"bg-success-50 dark:bg-success-950/30" },
            { label:"In Room",      val:todayCounts.inRoom, color:"text-primary-600 dark:text-primary-400", bg:"bg-primary-50 dark:bg-primary-950/30" },
            { label:"Waiting",      val:todayCounts.waiting,color:"text-amber-600 dark:text-amber-400",     bg:"bg-amber-50 dark:bg-amber-950/30"     },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.07 }}
              className={`${s.bg} rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-card text-center`}>
              <div className={`text-2xl font-black ${s.color}`}>{s.val}</div>
              <div className="text-xs text-slate-400 font-medium mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Filters + search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-wrap gap-2">
            {[["today","Today"],["tomorrow","Tomorrow"],["upcoming","Upcoming"],["completed","Completed"]].map(([val,label]) => (
              <button key={val} onClick={() => setFilter(val)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all
                  ${filter===val ? "bg-violet-600 text-white shadow-md" : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:border-violet-300"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-xs">
            <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patient or reason…" className="input-field pl-10 w-full" />
          </div>
        </div>

        {/* Appointment table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
          {/* Table head */}
          <div className="hidden sm:grid grid-cols-12 gap-3 px-5 py-3 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <div className="col-span-1">Token</div>
            <div className="col-span-3">Patient</div>
            <div className="col-span-3">Reason</div>
            <div className="col-span-2">Time</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1 text-right">Action</div>
          </div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <RiCalendarCheckLine className="text-4xl mb-3 opacity-30" />
              <p className="text-sm">No appointments for this filter.</p>
            </div>
          )}

          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {filtered.map((appt, i) => {
              const ss   = STATUS_STYLE[appt.status];
              const grad = AVATAR_COLORS[appt.id % AVATAR_COLORS.length];
              return (
                <motion.div key={appt.id} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:i*0.04 }}
                  className={`grid grid-cols-1 sm:grid-cols-12 gap-3 items-center px-5 py-3.5
                    hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer
                    ${appt.status==="in_progress" ? "bg-violet-50/40 dark:bg-violet-950/10" : ""}`}
                  onClick={() => setSelected(appt)}>

                  {/* Token */}
                  <div className="sm:col-span-1 hidden sm:flex">
                    <span className="text-xs font-black text-slate-500 dark:text-slate-400">{appt.token}</span>
                  </div>

                  {/* Patient */}
                  <div className="sm:col-span-3 flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                      {appt.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">{appt.name}</div>
                      <div className="text-xs text-slate-400">{appt.age}y · {appt.gender}</div>
                    </div>
                  </div>

                  {/* Reason */}
                  <div className="sm:col-span-3 hidden sm:block">
                    <span className="text-sm text-slate-600 dark:text-slate-300 truncate block">{appt.reason}</span>
                  </div>

                  {/* Time + type */}
                  <div className="sm:col-span-2 hidden sm:flex items-center gap-1.5">
                    {appt.type==="video"
                      ? <RiVideoLine className="text-violet-400 text-sm shrink-0" />
                      : <RiMapPinLine className="text-slate-400 text-sm shrink-0" />
                    }
                    <span className="text-sm text-slate-600 dark:text-slate-300">{appt.time}</span>
                  </div>

                  {/* Status */}
                  <div className="sm:col-span-2">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full ${ss.cls}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${ss.dot}`} />
                      {ss.label}
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="sm:col-span-1 hidden sm:flex justify-end">
                    <RiArrowRightLine className="text-slate-300 dark:text-slate-600 group-hover:text-primary-400" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && <AppointmentDetail appt={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </DashboardLayout>
  );
}
