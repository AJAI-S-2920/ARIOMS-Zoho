import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiCalendarCheckLine, RiHeartPulseLine, RiListOrdered,
  RiUserLine, RiSearchLine, RiAddLine,
  RiCloseLine, RiCheckboxCircleLine, RiTimeLine,
  RiUserAddLine, RiPhoneLine, RiStethoscopeLine,
  RiCalendarLine, RiMapPinLine, RiVideoLine,
  RiEditLine, RiDeleteBinLine, RiFilter3Line,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { formatDate, formatTime } from "../../../utils/formatters";

const NAV_ITEMS = [
  { path: PATHS.RECEPTION_DASHBOARD,    label: "Dashboard",    icon: RiHeartPulseLine    },
  { path: PATHS.RECEPTION_QUEUE,        label: "Live Queue",   icon: RiListOrdered       },
  { path: PATHS.RECEPTION_APPOINTMENTS, label: "Appointments", icon: RiCalendarCheckLine },
  { path: "/reception/profile",         label: "Profile",      icon: RiUserLine          },
];

const DOCTORS = [
  { id:1, name:"Dr. Ananya Sharma", dept:"Cardiology",  slots:["09:00 AM","09:30 AM","10:30 AM","11:00 AM","02:00 PM","03:00 PM"] },
  { id:2, name:"Dr. Rajan Mehta",   dept:"Dermatology", slots:["10:00 AM","10:30 AM","02:00 PM","02:30 PM","04:00 PM"]            },
  { id:3, name:"Dr. Kavya Iyer",    dept:"Neurology",   slots:["08:30 AM","11:30 AM","01:00 PM","03:30 PM","05:00 PM"]            },
];

const INITIAL_APPOINTMENTS = [
  { id:1,  patient:"Arjun Patel",    age:34, phone:"+91 98765 43210", doctor:"Dr. Ananya Sharma", dept:"Cardiology",  date:"2026-07-30", time:"09:00 AM", type:"in-person", status:"completed", token:"T-001" },
  { id:2,  patient:"Meera Krishnan", age:28, phone:"+91 97654 32109", doctor:"Dr. Ananya Sharma", dept:"Cardiology",  date:"2026-07-30", time:"09:30 AM", type:"in-person", status:"completed", token:"T-002" },
  { id:3,  patient:"Suresh Babu",    age:52, phone:"+91 96543 21098", doctor:"Dr. Ananya Sharma", dept:"Cardiology",  date:"2026-07-30", time:"10:00 AM", type:"in-person", status:"in_progress",token:"T-003"},
  { id:4,  patient:"Priya Nair",     age:41, phone:"+91 95432 10987", doctor:"Dr. Rajan Mehta",   dept:"Dermatology", date:"2026-07-30", time:"10:30 AM", type:"in-person", status:"confirmed", token:"T-004" },
  { id:5,  patient:"Karthik Rajan",  age:19, phone:"+91 94321 09876", doctor:"Dr. Rajan Mehta",   dept:"Dermatology", date:"2026-07-30", time:"11:00 AM", type:"in-person", status:"confirmed", token:"T-005" },
  { id:6,  patient:"Anjali Singh",   age:35, phone:"+91 93210 98765", doctor:"Dr. Kavya Iyer",    dept:"Neurology",   date:"2026-07-30", time:"11:30 AM", type:"video",     status:"confirmed", token:"T-006" },
  { id:7,  patient:"Mohan Kumar",    age:60, phone:"+91 92109 87654", doctor:"Dr. Ananya Sharma", dept:"Cardiology",  date:"2026-07-30", time:"02:00 PM", type:"in-person", status:"pending",   token:"T-007" },
  { id:8,  patient:"Lakshmi Devi",   age:55, phone:"+91 91098 76543", doctor:"Dr. Kavya Iyer",    dept:"Neurology",   date:"2026-07-31", time:"09:00 AM", type:"in-person", status:"confirmed", token:"—"     },
  { id:9,  patient:"Rajiv Menon",    age:47, phone:"+91 90987 65432", doctor:"Dr. Ananya Sharma", dept:"Cardiology",  date:"2026-07-31", time:"10:00 AM", type:"in-person", status:"confirmed", token:"—"     },
  { id:10, patient:"Divya Rao",      age:30, phone:"+91 89876 54321", doctor:"Dr. Rajan Mehta",   dept:"Dermatology", date:"2026-07-31", time:"02:00 PM", type:"in-person", status:"confirmed", token:"—"     },
  { id:11, patient:"Nisha Kapoor",   age:44, phone:"+91 88765 43210", doctor:"Dr. Kavya Iyer",    dept:"Neurology",   date:"2026-07-28", time:"03:00 PM", type:"in-person", status:"cancelled", token:"—"     },
  { id:12, patient:"Vikram Sethi",   age:38, phone:"+91 87654 32109", doctor:"Dr. Ananya Sharma", dept:"Cardiology",  date:"2026-07-25", time:"11:00 AM", type:"in-person", status:"completed", token:"T-008" },
];

const STATUS_STYLE = {
  confirmed:   { cls:"bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400", dot:"bg-success-500",  label:"Confirmed"   },
  in_progress: { cls:"bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400", dot:"bg-primary-500",  label:"In Progress" },
  pending:     { cls:"bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",         dot:"bg-amber-500",    label:"Pending"     },
  completed:   { cls:"bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",            dot:"bg-slate-400",    label:"Completed"   },
  cancelled:   { cls:"bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",                 dot:"bg-red-500",      label:"Cancelled"   },
};

// Book appointment modal
function BookModal({ onClose, onSave }) {
  const [form, setForm] = useState({ patient:"", age:"", phone:"", doctor:"1", date:"", slot:"", type:"in-person" });
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const today = new Date().toISOString().split("T")[0];
  const selDoc = DOCTORS.find(d => d.id === parseInt(form.doctor));

  function submit() {
    if (!form.patient || !form.date || !form.slot) return;
    onSave(form);
    setDone(true);
    setTimeout(onClose, 1500);
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div initial={{ scale:0.95, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:0.95 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg border border-slate-200 dark:border-slate-700 max-h-[90vh] overflow-y-auto">

        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10">
          <h2 className="font-bold text-slate-900 dark:text-white">
            {done ? "Appointment Booked" : `Book Appointment · Step ${step} of 2`}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <RiCloseLine className="text-lg" />
          </button>
        </div>

        {done ? (
          <div className="flex flex-col items-center py-12 px-6 text-center">
            <RiCheckboxCircleLine className="text-success-500 text-5xl mb-3" />
            <h3 className="font-black text-slate-900 dark:text-white text-lg mb-2">Appointment Confirmed!</h3>
            <p className="text-slate-400 text-sm">Patient and doctor notified via Catalyst Notifications.</p>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {/* Step progress */}
            <div className="flex items-center gap-2 mb-2">
              {[1,2].map(s => (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors
                    ${step >= s ? "bg-amber-500 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-400"}`}>
                    {step > s ? <RiCheckboxCircleLine /> : s}
                  </div>
                  {s < 2 && <div className={`h-0.5 flex-1 rounded transition-colors ${step > s ? "bg-amber-500" : "bg-slate-100 dark:bg-slate-800"}`} />}
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Patient Name *</label>
                    <input value={form.patient} onChange={(e) => setForm(p=>({...p,patient:e.target.value}))} placeholder="Full name" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Age</label>
                    <input type="number" value={form.age} onChange={(e) => setForm(p=>({...p,age:e.target.value}))} placeholder="Age" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Phone</label>
                    <input value={form.phone} onChange={(e) => setForm(p=>({...p,phone:e.target.value}))} placeholder="+91 XXXXX XXXXX" className="input-field" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Assign Doctor</label>
                    <select value={form.doctor} onChange={(e) => setForm(p=>({...p,doctor:e.target.value,slot:""}))} className="input-field">
                      {DOCTORS.map(d => <option key={d.id} value={d.id}>{d.name} · {d.dept}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Date *</label>
                  <input type="date" min={today} value={form.date} onChange={(e) => setForm(p=>({...p,date:e.target.value}))} className="input-field" />
                </div>
                {form.date && (
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Available Slots</label>
                    <div className="grid grid-cols-3 gap-2">
                      {selDoc?.slots.map(s => (
                        <button key={s} type="button" onClick={() => setForm(p=>({...p,slot:s}))}
                          className={`py-2.5 text-xs font-semibold rounded-xl border transition-all
                            ${form.slot===s ? "border-amber-500 bg-amber-500 text-white" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-300"}`}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[{id:"in-person",icon:RiMapPinLine,label:"In-Person"},{id:"video",icon:RiVideoLine,label:"Video"}].map(t => (
                      <button key={t.id} type="button" onClick={() => setForm(p=>({...p,type:t.id}))}
                        className={`flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-semibold transition-all
                          ${form.type===t.id ? "border-amber-500 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}>
                        <t.icon /> {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              {step > 1
                ? <button onClick={() => setStep(s=>s-1)} className="btn-secondary text-sm flex-1 justify-center">← Back</button>
                : <button onClick={onClose} className="btn-secondary text-sm flex-1 justify-center">Cancel</button>
              }
              {step < 2
                ? <button onClick={() => setStep(s=>s+1)} disabled={!form.patient}
                    className="btn-primary text-sm flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                    style={{background:"linear-gradient(135deg,#d97706,#b45309)"}}>
                    Continue →
                  </button>
                : <button onClick={submit} disabled={!form.date || !form.slot}
                    className="btn-primary text-sm flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                    style={{background:"linear-gradient(135deg,#d97706,#b45309)"}}>
                    <RiCheckboxCircleLine /> Confirm
                  </button>
              }
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function ReceptionAppointments() {
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [filter,     setFilter]     = useState("today");
  const [docFilter,  setDocFilter]  = useState("all");
  const [search,     setSearch]     = useState("");
  const [showBook,   setShowBook]   = useState(false);

  const today = "2026-07-30";

  const filtered = appointments.filter((a) => {
    const matchDate =
      filter === "today"    ? a.date === today :
      filter === "tomorrow" ? a.date === "2026-07-31" :
      filter === "pending"  ? a.status === "pending" :
      filter === "all"      ? true : true;
    const matchDoc    = docFilter === "all" || a.doctor.includes(docFilter);
    const matchSearch = !search ||
      a.patient.toLowerCase().includes(search.toLowerCase()) ||
      a.doctor.toLowerCase().includes(search.toLowerCase());
    return matchDate && matchDoc && matchSearch;
  });

  function handleSave(data) {
    const selDoc = DOCTORS.find(d => d.id === parseInt(data.doctor));
    const newAppt = {
      id: Date.now(),
      patient: data.patient, age: parseInt(data.age)||0,
      phone: data.phone, doctor: selDoc?.name||"",
      dept: selDoc?.dept||"", date: data.date, time: data.slot,
      type: data.type, status: "confirmed", token: "—",
    };
    setAppointments(p => [newAppt, ...p]);
  }

  function cancelAppt(id) {
    setAppointments(p => p.map(a => a.id===id ? {...a, status:"cancelled"} : a));
  }

  function confirmAppt(id) {
    setAppointments(p => p.map(a => a.id===id ? {...a, status:"confirmed"} : a));
  }

  const todayCount     = appointments.filter(a => a.date===today).length;
  const confirmedCount = appointments.filter(a => a.date===today && a.status==="confirmed").length;
  const pendingCount   = appointments.filter(a => a.status==="pending").length;

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="receptionist">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">Appointments</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Today: <span className="text-amber-500 font-semibold">{todayCount} booked</span> · <span className="text-success-500 font-semibold">{confirmedCount} confirmed</span>
              {pendingCount > 0 && <> · <span className="text-red-500 font-semibold">{pendingCount} pending approval</span></>}
            </p>
          </div>
          <button onClick={() => setShowBook(true)}
            className="btn-primary self-start"
            style={{background:"linear-gradient(135deg,#d97706,#b45309)"}}>
            <RiAddLine /> Book Appointment
          </button>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label:"Today Total",   val:todayCount,   cls:"text-slate-700 dark:text-white",               bg:"bg-white dark:bg-slate-900"           },
            { label:"Confirmed",     val:confirmedCount, cls:"text-success-600 dark:text-success-400",     bg:"bg-success-50 dark:bg-success-950/30" },
            { label:"Pending",       val:pendingCount, cls:"text-amber-600 dark:text-amber-400",           bg:"bg-amber-50 dark:bg-amber-950/30"     },
            { label:"Total in DB",   val:appointments.length, cls:"text-primary-600 dark:text-primary-400", bg:"bg-primary-50 dark:bg-primary-950/30"},
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}
              className={`${s.bg} rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-card text-center`}>
              <div className={`text-2xl font-black ${s.cls}`}>{s.val}</div>
              <div className="text-xs text-slate-400 font-medium mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-wrap gap-2">
            {[["today","Today"],["tomorrow","Tomorrow"],["pending","Pending"],["all","All"]].map(([val,label]) => (
              <button key={val} onClick={() => setFilter(val)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all
                  ${filter===val ? "bg-amber-500 text-white shadow-md" : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:border-amber-300"}`}>
                {label}
              </button>
            ))}
          </div>
          <select value={docFilter} onChange={(e) => setDocFilter(e.target.value)} className="input-field w-48 text-sm">
            <option value="all">All Doctors</option>
            {DOCTORS.map(d => <option key={d.id} value={d.name.split(" ")[1]}>{d.name}</option>)}
          </select>
          <div className="relative flex-1 max-w-xs">
            <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patient or doctor…" className="input-field pl-10 w-full" />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
          <div className="hidden lg:grid grid-cols-12 gap-3 px-5 py-3 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <div className="col-span-2">Patient</div>
            <div className="col-span-2">Doctor</div>
            <div className="col-span-2">Date & Time</div>
            <div className="col-span-1">Type</div>
            <div className="col-span-1">Token</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-14 text-slate-400">
                <RiCalendarCheckLine className="text-4xl mb-3 opacity-30" />
                <p className="text-sm">No appointments match this filter.</p>
              </div>
            )}
            {filtered.map((appt, i) => {
              const ss = STATUS_STYLE[appt.status];
              return (
                <motion.div key={appt.id} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:i*0.04 }}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-3 items-center px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors
                    ${appt.status==="in_progress" ? "bg-primary-50/30 dark:bg-primary-950/10" : ""}`}>

                  {/* Patient */}
                  <div className="lg:col-span-2">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{appt.patient}</div>
                    <div className="text-xs text-slate-400">{appt.age}y · {appt.phone}</div>
                  </div>

                  {/* Doctor */}
                  <div className="lg:col-span-2 hidden lg:block">
                    <div className="text-sm text-slate-700 dark:text-slate-200 truncate">{appt.doctor}</div>
                    <div className="text-xs text-slate-400">{appt.dept}</div>
                  </div>

                  {/* Date/Time */}
                  <div className="lg:col-span-2 hidden lg:flex items-center gap-1.5">
                    <RiCalendarLine className="text-slate-400 text-sm shrink-0" />
                    <div>
                      <div className="text-sm text-slate-700 dark:text-slate-200">{formatDate(appt.date)}</div>
                      <div className="text-xs text-slate-400">{appt.time}</div>
                    </div>
                  </div>

                  {/* Type */}
                  <div className="lg:col-span-1 hidden lg:flex items-center gap-1">
                    {appt.type==="video"
                      ? <><RiVideoLine className="text-violet-400 text-sm" /><span className="text-xs text-slate-400">Video</span></>
                      : <><RiMapPinLine className="text-slate-400 text-sm" /><span className="text-xs text-slate-400">In-Person</span></>
                    }
                  </div>

                  {/* Token */}
                  <div className="lg:col-span-1 hidden lg:block">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{appt.token}</span>
                  </div>

                  {/* Status */}
                  <div className="lg:col-span-2">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full ${ss.cls}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${ss.dot}`} />{ss.label}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="lg:col-span-2 flex items-center gap-1.5 justify-start lg:justify-end">
                    {appt.status === "pending" && (
                      <button onClick={() => confirmAppt(appt.id)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-success-500 hover:bg-success-400 text-white font-semibold transition-colors">
                        Confirm
                      </button>
                    )}
                    {(appt.status === "confirmed" || appt.status === "pending") && (
                      <button onClick={() => cancelAppt(appt.id)}
                        className="text-xs px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-800 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium transition-colors">
                        Cancel
                      </button>
                    )}
                    {appt.status === "completed" && (
                      <span className="text-xs text-slate-400 italic">Closed</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30 text-xs text-slate-400">
            <span>Showing {filtered.length} of {appointments.length} appointments</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showBook && <BookModal onClose={() => setShowBook(false)} onSave={handleSave} />}
      </AnimatePresence>
    </DashboardLayout>
  );
}
