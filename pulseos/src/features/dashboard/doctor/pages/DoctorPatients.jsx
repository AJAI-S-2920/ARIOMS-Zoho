import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiUserHeartLine, RiHeartPulseLine, RiCalendarCheckLine,
  RiCapsuleLine, RiUserLine, RiSearchLine,
  RiCloseLine, RiPhoneLine, RiMailLine,
  RiDropLine, RiAlertLine, RiFileTextLine,
  RiArrowRightLine, RiFilter3Line, RiHistoryLine,
} from "react-icons/ri";
import DashboardLayout from "../../../../components/layout/DashboardLayout";
import { PATHS } from "../../../../routes/paths";
import { formatDate, formatAge, getInitials } from "../../../../utils/formatters";

const NAV_ITEMS = [
  { path: PATHS.DOCTOR_DASHBOARD,     label: "Dashboard",     icon: RiHeartPulseLine    },
  { path: PATHS.DOCTOR_APPOINTMENTS,  label: "Appointments",  icon: RiCalendarCheckLine },
  { path: PATHS.DOCTOR_PATIENTS,      label: "My Patients",   icon: RiUserHeartLine     },
  { path: PATHS.DOCTOR_PRESCRIPTIONS, label: "Prescriptions", icon: RiCapsuleLine       },
  { path: "/doctor/profile",          label: "Profile",       icon: RiUserLine          },
];

const PATIENTS = [
  {
    id:1, name:"Arjun Patel",    dob:"1992-04-10", gender:"Male",   bloodGroup:"O+",  phone:"+91 98765 43210", email:"arjun.patel@gmail.com",
    conditions:["Hypertension Stage 1","Hyperlipidaemia"], allergies:["Penicillin"],
    lastVisit:"2026-07-30", totalVisits:8, status:"active",
    medications:["Amlodipine 5mg","Atorvastatin 10mg"],
    history:[
      { date:"2026-07-30", reason:"Follow-up – Hypertension",   notes:"BP 138/88. Continue Amlodipine."     },
      { date:"2026-07-05", reason:"ECG Review",                  notes:"Normal sinus rhythm."                },
      { date:"2026-06-10", reason:"Lipid Profile Review",        notes:"LDL elevated. Started Atorvastatin." },
    ],
  },
  {
    id:2, name:"Meera Krishnan", dob:"1998-01-22", gender:"Female", bloodGroup:"A+",  phone:"+91 97654 32109", email:"meera.k@gmail.com",
    conditions:["Allergic Dermatitis"], allergies:["Pollen","Dust mites"],
    lastVisit:"2026-07-30", totalVisits:3, status:"active",
    medications:["Cetirizine 10mg"],
    history:[
      { date:"2026-07-30", reason:"Skin rash – follow up", notes:"Improving. Continue Betamethasone." },
      { date:"2026-06-28", reason:"Initial consultation",   notes:"Allergic contact dermatitis diagnosed." },
    ],
  },
  {
    id:3, name:"Lakshmi Devi",   dob:"1971-08-20", gender:"Female", bloodGroup:"B+",  phone:"+91 91098 76543", email:"lakshmi.d@gmail.com",
    conditions:["Type 2 Diabetes","Hypothyroidism"], allergies:["Sulfa drugs"],
    lastVisit:"2026-07-25", totalVisits:14, status:"active",
    medications:["Metformin 500mg","Levothyroxine 50mcg"],
    history:[
      { date:"2026-07-25", reason:"Diabetes review",    notes:"HbA1c 7.1. Adjusted Metformin dose."  },
      { date:"2026-06-20", reason:"Thyroid follow-up",  notes:"TSH normal. Continue Levothyroxine."  },
    ],
  },
  {
    id:4, name:"Rahul Gupta",    dob:"1981-03-05", gender:"Male",   bloodGroup:"AB+", phone:"+91 89876 54321", email:"rahul.g@gmail.com",
    conditions:["Asthma – mild intermittent"], allergies:["Aspirin","NSAIDs"],
    lastVisit:"2026-07-22", totalVisits:5, status:"active",
    medications:["Salbutamol Inhaler (SOS)","Montelukast 10mg"],
    history:[
      { date:"2026-07-22", reason:"Asthma review",     notes:"No acute episodes. Continue Montelukast." },
      { date:"2026-05-10", reason:"Wheeze – acute",    notes:"Nebulisation done. Prescribed Montelukast." },
    ],
  },
  {
    id:5, name:"Suresh Babu",    dob:"1974-09-05", gender:"Male",   bloodGroup:"O-",  phone:"+91 96543 21098", email:"suresh.b@gmail.com",
    conditions:["Ischemic Heart Disease","Hypertension"], allergies:["Penicillin","Latex"],
    lastVisit:"2026-07-30", totalVisits:20, status:"active",
    medications:["Aspirin 75mg","Metoprolol 25mg","Amlodipine 5mg"],
    history:[
      { date:"2026-07-30", reason:"Chest pain evaluation",  notes:"ECG done – no STEMI. Stress test ordered." },
      { date:"2026-07-15", reason:"Cardiology follow-up",   notes:"BP controlled. Continue medications."       },
    ],
  },
  {
    id:6, name:"Divya Rao",      dob:"1996-12-03", gender:"Female", bloodGroup:"A-",  phone:"+91 89876 54321", email:"divya.r@gmail.com",
    conditions:["Hypertension – new onset"], allergies:[],
    lastVisit:"2026-07-28", totalVisits:2, status:"active",
    medications:["Amlodipine 2.5mg"],
    history:[
      { date:"2026-07-28", reason:"BP monitoring – new patient", notes:"Started Amlodipine 2.5mg. Follow-up in 2w." },
    ],
  },
];

const AVATAR_COLORS = [
  "from-violet-500 to-violet-600","from-primary-500 to-primary-600",
  "from-success-500 to-success-600","from-amber-500 to-amber-600",
  "from-pink-500 to-pink-600","from-cyan-500 to-cyan-600",
];

function PatientDrawer({ patient, onClose }) {
  const [tab, setTab] = useState("overview");
  const grad = AVATAR_COLORS[patient.id % AVATAR_COLORS.length];

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-sm"
      onClick={onClose}>
      <motion.div initial={{ x:"100%" }} animate={{ x:0 }} exit={{ x:"100%" }}
        transition={{ type:"spring", stiffness:300, damping:30 }}
        className="h-full w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <h2 className="font-bold text-slate-900 dark:text-white">Patient Record</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <RiCloseLine className="text-lg" />
          </button>
        </div>

        {/* Patient hero */}
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-white text-xl font-black shrink-0`}>
              {getInitials(patient.name)}
            </div>
            <div>
              <div className="text-lg font-black text-slate-900 dark:text-white">{patient.name}</div>
              <div className="text-sm text-slate-400">{formatAge(patient.dob)} · {patient.gender} · {patient.bloodGroup}</div>
            </div>
            <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
              <RiDropLine className="text-red-500 text-sm" />
              <span className="text-sm font-black text-red-600 dark:text-red-400">{patient.bloodGroup}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <a href={`tel:${patient.phone}`} className="flex items-center gap-1.5 text-slate-500 hover:text-primary-500 transition-colors">
              <RiPhoneLine />{patient.phone}
            </a>
            <span className="flex items-center gap-1.5 text-slate-500 truncate">
              <RiMailLine />{patient.email}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 px-6 shrink-0">
          {[["overview","Overview"],["history","History"],["rx","Medications"]].map(([id,label]) => (
            <button key={id} onClick={() => setTab(id)}
              className={`pb-3 pt-3 mr-6 text-sm font-semibold border-b-2 transition-colors
                ${tab===id ? "border-violet-500 text-violet-600 dark:text-violet-400" : "border-transparent text-slate-400 hover:text-slate-600"}`}>
              {label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">

          {/* Overview */}
          {tab==="overview" && (
            <>
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Medical Conditions</div>
                <div className="space-y-2">
                  {patient.conditions.map((c) => (
                    <div key={c} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                      <RiHeartPulseLine className="text-red-400 shrink-0" />{c}
                    </div>
                  ))}
                </div>
              </div>
              {patient.allergies.length > 0 && (
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Allergies</div>
                  <div className="flex flex-wrap gap-2">
                    {patient.allergies.map((a) => (
                      <span key={a} className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                        ⚠ {a}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/20 text-center border border-primary-100 dark:border-primary-900">
                  <div className="text-2xl font-black text-primary-600 dark:text-primary-400">{patient.totalVisits}</div>
                  <div className="text-xs text-slate-400 mt-0.5">Total Visits</div>
                </div>
                <div className="p-3 rounded-xl bg-success-50 dark:bg-success-950/20 text-center border border-success-100 dark:border-success-900">
                  <div className="text-sm font-black text-success-600 dark:text-success-400">{formatDate(patient.lastVisit)}</div>
                  <div className="text-xs text-slate-400 mt-0.5">Last Visit</div>
                </div>
              </div>
            </>
          )}

          {/* History */}
          {tab==="history" && (
            <div className="space-y-3">
              {patient.history.map((h, i) => (
                <motion.div key={i} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.07 }}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 mb-2">
                    <RiHistoryLine className="text-violet-400 text-sm" />
                    <span className="text-xs text-slate-400 font-medium">{formatDate(h.date)}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-800 dark:text-white mb-1">{h.reason}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{h.notes}</div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Medications */}
          {tab==="rx" && (
            <div className="space-y-2">
              {patient.medications.map((med, i) => (
                <motion.div key={med} initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.07 }}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-violet-50 dark:bg-violet-950/20 border border-violet-100 dark:border-violet-900">
                  <RiCapsuleLine className="text-violet-500 shrink-0" />
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{med}</span>
                </motion.div>
              ))}
              <button className="w-full mt-2 py-2.5 rounded-xl text-sm font-semibold text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-800 hover:bg-violet-50 dark:hover:bg-violet-950/20 transition-colors">
                + Write New Prescription
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function DoctorPatients() {
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = PATIENTS.filter((p) => {
    const matchFilter = filter==="all" || p.conditions.some(c => c.toLowerCase().includes(filter));
    const matchSearch = !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.conditions.some(c => c.toLowerCase().includes(search.toLowerCase()));
    return matchFilter && matchSearch;
  });

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="doctor">
      <div className="p-6 space-y-6 max-w-5xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">My Patients</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{PATIENTS.length} patients under your care</p>
          </div>
        </motion.div>

        {/* Search + filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or condition…" className="input-field pl-10 w-full" />
          </div>
          <div className="flex flex-wrap gap-2">
            {[["all","All"],["hypertension","Hypertension"],["diabetes","Diabetes"],["asthma","Asthma"]].map(([val,label]) => (
              <button key={val} onClick={() => setFilter(val)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all
                  ${filter===val ? "bg-violet-600 text-white" : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:border-violet-300"}`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Patient grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((patient, i) => {
            const grad = AVATAR_COLORS[patient.id % AVATAR_COLORS.length];
            return (
              <motion.div key={patient.id} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.07 }}
                onClick={() => setSelected(patient)}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5
                  hover:shadow-card-hover hover:border-violet-200 dark:hover:border-violet-800 transition-all cursor-pointer group">

                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-white font-bold shrink-0`}>
                      {getInitials(patient.name)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">{patient.name}</div>
                      <div className="text-xs text-slate-400">{formatAge(patient.dob)} · {patient.gender}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-red-50 dark:bg-red-950/30">
                    <RiDropLine className="text-red-400 text-xs" />
                    <span className="text-xs font-black text-red-500">{patient.bloodGroup}</span>
                  </div>
                </div>

                {/* Conditions */}
                <div className="space-y-1.5 mb-4">
                  {patient.conditions.slice(0,2).map((c) => (
                    <div key={c} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />{c}
                    </div>
                  ))}
                </div>

                {/* Allergies */}
                {patient.allergies.length > 0 && (
                  <div className="flex items-center gap-1.5 mb-4">
                    <RiAlertLine className="text-amber-400 text-xs shrink-0" />
                    <span className="text-xs text-amber-600 dark:text-amber-400 font-medium truncate">
                      Allergic: {patient.allergies.join(", ")}
                    </span>
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-slate-800">
                  <span className="text-xs text-slate-400">Last: {formatDate(patient.lastVisit)}</span>
                  <span className="text-xs font-bold text-violet-500 flex items-center gap-0.5">
                    {patient.totalVisits} visits <RiArrowRightLine />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && <PatientDrawer patient={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </DashboardLayout>
  );
}
