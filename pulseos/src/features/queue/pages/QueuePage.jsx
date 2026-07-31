import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiListOrdered, RiHeartPulseLine, RiCalendarCheckLine,
  RiUserLine, RiPhoneLine, RiUserAddLine,
  RiCheckboxCircleLine, RiSkipForwardLine, RiTimeLine,
  RiRefreshLine, RiBellLine, RiCloseLine,
  RiAlertLine, RiArrowUpLine, RiArrowDownLine,
  RiMicLine, RiVolumeUpLine,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { formatTime } from "../../../utils/formatters";

const NAV_ITEMS = [
  { path: PATHS.RECEPTION_DASHBOARD,    label: "Dashboard",    icon: RiHeartPulseLine    },
  { path: PATHS.RECEPTION_QUEUE,        label: "Live Queue",   icon: RiListOrdered       },
  { path: PATHS.RECEPTION_APPOINTMENTS, label: "Appointments", icon: RiCalendarCheckLine },
  { path: "/reception/profile",         label: "Profile",      icon: RiUserLine          },
];

const DOCTORS = [
  { id: 1, name: "Dr. Ananya Sharma", dept: "Cardiology",   room: "Room 204, Block A", color: "bg-violet-500" },
  { id: 2, name: "Dr. Rajan Mehta",   dept: "Dermatology",  room: "Room 112, Block B", color: "bg-primary-500" },
  { id: 3, name: "Dr. Kavya Iyer",    dept: "Neurology",    room: "Room 308, Block C", color: "bg-success-500" },
];

const INITIAL_QUEUE = [
  { id:1,  token:"T-001", name:"Arjun Patel",    age:34, phone:"+91 98765 43210", doctor:1, priority:"normal",    status:"completed",   waitMin:0,  calledAt:"09:05 AM", checkedIn:"09:00 AM" },
  { id:2,  token:"T-002", name:"Meera Krishnan", age:28, phone:"+91 97654 32109", doctor:1, priority:"normal",    status:"completed",   waitMin:0,  calledAt:"09:35 AM", checkedIn:"09:28 AM" },
  { id:3,  token:"T-003", name:"Suresh Babu",    age:52, phone:"+91 96543 21098", doctor:1, priority:"urgent",    status:"in_room",     waitMin:0,  calledAt:"10:02 AM", checkedIn:"09:58 AM" },
  { id:4,  token:"T-004", name:"Priya Nair",     age:41, phone:"+91 95432 10987", doctor:2, priority:"normal",    status:"waiting",     waitMin:8,  calledAt:null,        checkedIn:"10:15 AM" },
  { id:5,  token:"T-005", name:"Karthik Rajan",  age:19, phone:"+91 94321 09876", doctor:2, priority:"normal",    status:"waiting",     waitMin:21, calledAt:null,        checkedIn:"10:02 AM" },
  { id:6,  token:"T-006", name:"Anjali Singh",   age:35, phone:"+91 93210 98765", doctor:3, priority:"normal",    status:"waiting",     waitMin:34, calledAt:null,        checkedIn:"09:49 AM" },
  { id:7,  token:"T-007", name:"Mohan Kumar",    age:60, phone:"+91 92109 87654", doctor:1, priority:"urgent",    status:"waiting",     waitMin:47, calledAt:null,        checkedIn:"09:36 AM" },
  { id:8,  token:"T-008", name:"Lakshmi Devi",   age:55, phone:"+91 91098 76543", doctor:3, priority:"normal",    status:"waiting",     waitMin:55, calledAt:null,        checkedIn:"09:28 AM" },
  { id:9,  token:"T-009", name:"Rajiv Menon",    age:47, phone:"+91 90987 65432", doctor:2, priority:"normal",    status:"waiting",     waitMin:68, calledAt:null,        checkedIn:"09:15 AM" },
  { id:10, token:"T-010", name:"Divya Rao",      age:30, phone:"+91 89876 54321", doctor:1, priority:"normal",    status:"waiting",     waitMin:72, calledAt:null,        checkedIn:"09:11 AM" },
];

const STATUS_STYLE = {
  waiting:   { cls:"bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",     dot:"bg-amber-500",   label:"Waiting"    },
  in_room:   { cls:"bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400", dot:"bg-primary-500", label:"In Room"    },
  called:    { cls:"bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400", dot:"bg-violet-500",  label:"Called"     },
  completed: { cls:"bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",        dot:"bg-slate-400",   label:"Done"       },
  skipped:   { cls:"bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",             dot:"bg-red-500",     label:"Skipped"    },
};

// Walk-in registration modal
function WalkInModal({ doctors, onClose, onAdd }) {
  const [form, setForm] = useState({ name:"", age:"", phone:"", doctor:"1", priority:"normal" });
  const [done, setDone] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (!form.name || !form.age) return;
    onAdd(form);
    setDone(true);
    setTimeout(onClose, 1500);
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div initial={{ scale:0.95, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:0.95 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md border border-slate-200 dark:border-slate-700">

        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="font-bold text-slate-900 dark:text-white">Register Walk-in Patient</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <RiCloseLine className="text-lg" />
          </button>
        </div>

        {done ? (
          <div className="flex flex-col items-center py-12 px-6 text-center">
            <RiCheckboxCircleLine className="text-success-500 text-5xl mb-3" />
            <h3 className="font-black text-slate-900 dark:text-white text-lg mb-1">Patient Added to Queue</h3>
            <p className="text-slate-400 text-sm">Token assigned successfully.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Patient Name *</label>
                <input value={form.name} onChange={(e) => setForm(p=>({...p,name:e.target.value}))} placeholder="Full name" className="input-field" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Age *</label>
                <input type="number" value={form.age} onChange={(e) => setForm(p=>({...p,age:e.target.value}))} placeholder="Age" className="input-field" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Phone</label>
                <input value={form.phone} onChange={(e) => setForm(p=>({...p,phone:e.target.value}))} placeholder="+91 XXXXX XXXXX" className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Assign to Doctor</label>
                <select value={form.doctor} onChange={(e) => setForm(p=>({...p,doctor:e.target.value}))} className="input-field">
                  {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Priority</label>
                <select value={form.priority} onChange={(e) => setForm(p=>({...p,priority:e.target.value}))} className="input-field">
                  <option value="normal">Normal</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center text-sm">Cancel</button>
              <button type="submit" className="btn-primary flex-1 justify-center text-sm" style={{background:"linear-gradient(135deg,#d97706,#b45309)"}}>
                <RiUserAddLine /> Add to Queue
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function QueuePage() {
  const [queue,      setQueue]      = useState(INITIAL_QUEUE);
  const [docFilter,  setDocFilter]  = useState("all");
  const [showWalkIn, setShowWalkIn] = useState(false);
  const [announced,  setAnnounced]  = useState(new Set());
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Auto-increment wait times every 60s to simulate live data
  useEffect(() => {
    const interval = setInterval(() => {
      setQueue(prev => prev.map(p => p.status === "waiting" ? {...p, waitMin: p.waitMin + 1} : p));
      setLastUpdate(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const filtered = queue.filter(p => docFilter === "all" || String(p.doctor) === docFilter);

  const stats = {
    total:     queue.length,
    waiting:   queue.filter(p => p.status === "waiting").length,
    inRoom:    queue.filter(p => p.status === "in_room").length,
    completed: queue.filter(p => p.status === "completed").length,
    urgent:    queue.filter(p => p.priority === "urgent" && p.status === "waiting").length,
  };

  function callPatient(id) {
    setQueue(prev => prev.map(p => p.id === id ? {...p, status:"called", calledAt: formatTime(new Date())} : p));
    setAnnounced(s => new Set(s).add(id));
    // In production: trigger Catalyst Notification to patient's device
  }

  function markInRoom(id) {
    setQueue(prev => prev.map(p => p.id === id ? {...p, status:"in_room"} : p));
  }

  function completePatient(id) {
    setQueue(prev => prev.map(p => p.id === id ? {...p, status:"completed"} : p));
  }

  function skipPatient(id) {
    setQueue(prev => prev.map(p => p.id === id ? {...p, status:"skipped"} : p));
  }

  function priorityUp(id) {
    setQueue(prev => {
      const idx  = prev.findIndex(p => p.id === id);
      if (idx <= 0) return prev;
      const arr  = [...prev];
      [arr[idx-1], arr[idx]] = [arr[idx], arr[idx-1]];
      return arr;
    });
  }

  function addWalkIn(data) {
    const newToken = `T-${String(queue.length + 1).padStart(3,"0")}`;
    const newEntry = {
      id: Date.now(), token: newToken,
      name: data.name, age: parseInt(data.age), phone: data.phone,
      doctor: parseInt(data.doctor), priority: data.priority,
      status: "waiting", waitMin: 0, calledAt: null,
      checkedIn: formatTime(new Date()),
    };
    setQueue(prev => [...prev, newEntry]);
  }

  const waitColor = (min) =>
    min > 60 ? "text-red-500" :
    min > 30 ? "text-amber-500" :
    "text-success-500";

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="receptionist">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">Live Queue Management</h1>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success-400" />
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Last updated {formatTime(lastUpdate)} · Powered by Catalyst Cache
            </p>
          </div>
          <div className="flex gap-2 self-start sm:self-auto">
            <button onClick={() => setLastUpdate(new Date())}
              className="btn-secondary text-sm">
              <RiRefreshLine /> Refresh
            </button>
            <button onClick={() => setShowWalkIn(true)}
              className="btn-primary text-sm"
              style={{background:"linear-gradient(135deg,#d97706,#b45309)"}}>
              <RiUserAddLine /> Walk-in
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label:"Total",      val:stats.total,     cls:"text-slate-700 dark:text-white",               bg:"bg-white dark:bg-slate-900"              },
            { label:"Waiting",    val:stats.waiting,   cls:"text-amber-600 dark:text-amber-400",           bg:"bg-amber-50 dark:bg-amber-950/30"        },
            { label:"In Room",    val:stats.inRoom,    cls:"text-primary-600 dark:text-primary-400",       bg:"bg-primary-50 dark:bg-primary-950/30"    },
            { label:"Completed",  val:stats.completed, cls:"text-success-600 dark:text-success-400",       bg:"bg-success-50 dark:bg-success-950/30"    },
            { label:"Urgent",     val:stats.urgent,    cls:"text-red-600 dark:text-red-400 font-black",    bg:"bg-red-50 dark:bg-red-950/30"            },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}
              className={`${s.bg} rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-card text-center`}>
              <div className={`text-2xl font-black ${s.cls}`}>{s.val}</div>
              <div className="text-xs text-slate-400 font-medium mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Urgent alert */}
        <AnimatePresence>
          {stats.urgent > 0 && (
            <motion.div initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
              <RiAlertLine className="text-red-500 text-lg shrink-0" />
              <p className="text-sm text-red-700 dark:text-red-300 font-medium">
                {stats.urgent} urgent patient{stats.urgent>1?"s":""} in queue. Please prioritise.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Doctor filter tabs */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setDocFilter("all")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all
              ${docFilter==="all" ? "bg-amber-500 text-white shadow-md" : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:border-amber-300"}`}>
            All Doctors
          </button>
          {DOCTORS.map(d => (
            <button key={d.id} onClick={() => setDocFilter(String(d.id))}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all
                ${docFilter===String(d.id) ? "bg-amber-500 text-white shadow-md" : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:border-amber-300"}`}>
              {d.name.split(" ").slice(0,2).join(" ")}
              <span className="ml-1.5 text-xs opacity-70">
                ({queue.filter(p=>p.doctor===d.id && p.status==="waiting").length})
              </span>
            </button>
          ))}
        </div>

        {/* Queue table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
          {/* Header */}
          <div className="hidden sm:grid grid-cols-12 gap-3 px-5 py-3 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <div className="col-span-1">Token</div>
            <div className="col-span-2">Patient</div>
            <div className="col-span-2">Doctor</div>
            <div className="col-span-1">Priority</div>
            <div className="col-span-2">Wait</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {filtered.map((patient, i) => {
              const ss  = STATUS_STYLE[patient.status];
              const doc = DOCTORS.find(d => d.id === patient.doctor);
              const isCalled = announced.has(patient.id);

              return (
                <motion.div key={patient.id}
                  initial={{ opacity:0 }} animate={{ opacity:1 }}
                  transition={{ delay:i*0.04 }}
                  layout
                  className={`grid grid-cols-1 sm:grid-cols-12 gap-3 items-center px-5 py-3.5
                    transition-colors
                    ${patient.status==="in_room"  ? "bg-primary-50/40 dark:bg-primary-950/10" : ""}
                    ${patient.status==="called"   ? "bg-violet-50/40 dark:bg-violet-950/10"  : ""}
                    ${patient.priority==="urgent" && patient.status==="waiting" ? "bg-red-50/30 dark:bg-red-950/10" : ""}
                    ${patient.status==="completed" || patient.status==="skipped" ? "opacity-50" : ""}`}
                >
                  {/* Token */}
                  <div className="sm:col-span-1">
                    <span className="text-sm font-black text-slate-600 dark:text-slate-300">{patient.token}</span>
                  </div>

                  {/* Patient */}
                  <div className="sm:col-span-2">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{patient.name}</div>
                    <div className="text-xs text-slate-400">{patient.age}y · {patient.phone}</div>
                  </div>

                  {/* Doctor */}
                  <div className="sm:col-span-2 hidden sm:block">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${doc?.color} shrink-0`} />
                      <span className="text-xs text-slate-600 dark:text-slate-300 truncate">{doc?.name}</span>
                    </div>
                    <div className="text-xs text-slate-400 truncate">{doc?.room}</div>
                  </div>

                  {/* Priority */}
                  <div className="sm:col-span-1 hidden sm:block">
                    {patient.priority === "urgent"
                      ? <span className="text-xs font-bold text-red-500 flex items-center gap-1"><RiAlertLine />Urgent</span>
                      : <span className="text-xs text-slate-400">Normal</span>
                    }
                  </div>

                  {/* Wait time */}
                  <div className="sm:col-span-2 hidden sm:block">
                    {patient.status === "waiting" && (
                      <div className={`text-sm font-bold ${waitColor(patient.waitMin)}`}>
                        {patient.waitMin}m
                        {patient.waitMin > 45 && <span className="text-xs ml-1 font-normal">(overdue)</span>}
                      </div>
                    )}
                    {patient.status === "in_room" && (
                      <span className="text-xs text-primary-500 font-medium">Called {patient.calledAt}</span>
                    )}
                    {patient.status === "completed" && (
                      <span className="text-xs text-slate-400">Done</span>
                    )}
                  </div>

                  {/* Status badge */}
                  <div className="sm:col-span-2">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full ${ss.cls}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${ss.dot}`} />
                      {ss.label}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="sm:col-span-2 flex items-center gap-1.5 justify-start sm:justify-end flex-wrap">
                    {patient.status === "waiting" && (
                      <>
                        <button onClick={() => priorityUp(patient.id)} title="Move up"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/20 transition-colors">
                          <RiArrowUpLine className="text-sm" />
                        </button>
                        <button onClick={() => callPatient(patient.id)}
                          className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg
                            bg-amber-500 hover:bg-amber-400 text-white font-semibold transition-colors whitespace-nowrap">
                          <RiVolumeUpLine className="text-xs" />Call
                        </button>
                        <button onClick={() => skipPatient(patient.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors" title="Skip">
                          <RiSkipForwardLine className="text-sm" />
                        </button>
                      </>
                    )}
                    {patient.status === "called" && (
                      <button onClick={() => markInRoom(patient.id)}
                        className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg
                          bg-primary-500 hover:bg-primary-400 text-white font-semibold transition-colors whitespace-nowrap">
                        In Room
                      </button>
                    )}
                    {patient.status === "in_room" && (
                      <button onClick={() => completePatient(patient.id)}
                        className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg
                          bg-success-500 hover:bg-success-400 text-white font-semibold transition-colors whitespace-nowrap">
                        <RiCheckboxCircleLine className="text-xs" />Done
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <RiBellLine className="text-primary-400" />
              Patients are automatically notified via <span className="font-semibold text-slate-600 dark:text-slate-300">Catalyst Notifications</span> when called.
            </div>
            <span>{filtered.length} entries</span>
          </div>
        </div>

      </div>

      <AnimatePresence>
        {showWalkIn && <WalkInModal doctors={DOCTORS} onClose={() => setShowWalkIn(false)} onAdd={addWalkIn} />}
      </AnimatePresence>
    </DashboardLayout>
  );
}
