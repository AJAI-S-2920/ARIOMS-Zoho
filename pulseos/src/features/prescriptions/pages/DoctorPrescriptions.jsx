import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiCapsuleLine, RiHeartPulseLine, RiCalendarCheckLine,
  RiUserHeartLine, RiUserLine, RiSearchLine,
  RiAddLine, RiCloseLine, RiCheckboxCircleLine,
  RiDeleteBinLine, RiDownloadLine, RiAlertLine,
  RiEditLine, RiPrinterLine,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { formatDate } from "../../../utils/formatters";
import { useAuth } from "../../../context/AuthContext";

const NAV_ITEMS = [
  { path: PATHS.DOCTOR_DASHBOARD,     label: "Dashboard",     icon: RiHeartPulseLine    },
  { path: PATHS.DOCTOR_APPOINTMENTS,  label: "Appointments",  icon: RiCalendarCheckLine },
  { path: PATHS.DOCTOR_PATIENTS,      label: "My Patients",   icon: RiUserHeartLine     },
  { path: PATHS.DOCTOR_PRESCRIPTIONS, label: "Prescriptions", icon: RiCapsuleLine       },
  { path: "/doctor/profile",          label: "Profile",       icon: RiUserLine          },
];

const INITIAL_PRESCRIPTIONS = [
  {
    id:"RX-2026-0041", patient:"Arjun Patel",    date:"2026-07-28", diagnosis:"Hypertension Stage 1", status:"active",
    drugs:[
      { name:"Amlodipine 5mg",    dose:"1 tab",  freq:"Once daily",  timing:"After breakfast", qty:30, duration:"30 days" },
      { name:"Atorvastatin 10mg", dose:"1 tab",  freq:"Once daily",  timing:"At bedtime",      qty:30, duration:"30 days" },
    ],
    notes:"Avoid grapefruit. Monitor BP weekly.", followUp:"2026-08-28",
  },
  {
    id:"RX-2026-0038", patient:"Lakshmi Devi",   date:"2026-07-25", diagnosis:"Type 2 Diabetes – review", status:"active",
    drugs:[
      { name:"Metformin 500mg",   dose:"1 tab",  freq:"Twice daily", timing:"With meals",      qty:60, duration:"30 days" },
    ],
    notes:"HbA1c 7.1. Diet counselling advised.", followUp:"2026-08-25",
  },
  {
    id:"RX-2026-0028", patient:"Meera Krishnan", date:"2026-07-20", diagnosis:"Tension Headache", status:"completed",
    drugs:[
      { name:"Paracetamol 500mg", dose:"1-2 tab",freq:"SOS q6h",    timing:"With water",       qty:20, duration:"5 days"  },
      { name:"Dicyclomine 10mg",  dose:"1 tab",  freq:"Twice daily", timing:"Before meals",    qty:10, duration:"5 days"  },
    ],
    notes:"Rest adequately. Follow up if symptoms persist.", followUp:"2026-07-25",
  },
  {
    id:"RX-2026-0021", patient:"Rahul Gupta",    date:"2026-07-10", diagnosis:"Asthma – acute exacerbation", status:"completed",
    drugs:[
      { name:"Salbutamol 2.5mg Neb",dose:"1 neb",freq:"q20min x3",  timing:"Acute",            qty:3,  duration:"1 day"   },
      { name:"Montelukast 10mg",    dose:"1 tab", freq:"Once daily", timing:"At night",         qty:30, duration:"30 days" },
    ],
    notes:"Advised to carry rescue inhaler. Avoid triggers.", followUp:"2026-08-10",
  },
  {
    id:"RX-2026-0015", patient:"Suresh Babu",    date:"2026-07-05", diagnosis:"Hyperlipidaemia", status:"active",
    drugs:[
      { name:"Rosuvastatin 10mg",  dose:"1 tab",  freq:"Once daily", timing:"Evening meal",    qty:30, duration:"30 days" },
    ],
    notes:"Low-fat diet. Recheck lipid profile in 3 months.", followUp:"2026-10-05",
  },
];

const DRUG_TEMPLATES = [
  "Amlodipine 5mg","Atorvastatin 10mg","Metformin 500mg","Paracetamol 500mg",
  "Amoxicillin 500mg","Cetirizine 10mg","Pantoprazole 40mg","Montelukast 10mg",
  "Aspirin 75mg","Metoprolol 25mg","Losartan 50mg","Salbutamol Inhaler",
];

const STATUS_STYLE = {
  active:    { cls:"bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400", label:"Active"    },
  completed: { cls:"bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",           label:"Completed" },
};

// New prescription modal
function NewRxModal({ onClose, onSave }) {
  const { user } = useAuth();
  const [patient,    setPatient]    = useState("");
  const [diagnosis,  setDiagnosis]  = useState("");
  const [notes,      setNotes]      = useState("");
  const [followUp,   setFollowUp]   = useState("");
  const [drugs,      setDrugs]      = useState([{ name:"", dose:"", freq:"", timing:"", qty:"", duration:"" }]);
  const [submitted,  setSubmitted]  = useState(false);

  function addDrug()   { setDrugs((d) => [...d, { name:"", dose:"", freq:"", timing:"", qty:"", duration:"" }]); }
  function rmDrug(i)   { setDrugs((d) => d.filter((_, idx) => idx !== i)); }
  function updateDrug(i, key, val) { setDrugs((d) => d.map((dr, idx) => idx===i ? {...dr, [key]:val} : dr)); }

  function save() {
    if (!patient || !diagnosis || drugs[0].name==="") return;
    onSave({ patient, diagnosis, drugs, notes, followUp });
    setSubmitted(true);
    setTimeout(onClose, 1500);
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div initial={{ scale:0.95, y:20 }} animate={{ scale:1, y:0 }} exit={{ scale:0.95 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-700">

        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10">
          <h2 className="font-bold text-slate-900 dark:text-white text-base">New Prescription</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <RiCloseLine className="text-lg" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
            <RiCheckboxCircleLine className="text-success-500 text-5xl mb-4" />
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">Prescription Saved</h3>
            <p className="text-slate-400 text-sm">Patient will be notified via Catalyst Notifications.</p>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {/* Patient + diagnosis */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Patient Name</label>
                <input value={patient} onChange={(e) => setPatient(e.target.value)} placeholder="Full name" className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Diagnosis</label>
                <input value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="Primary diagnosis" className="input-field" />
              </div>
            </div>

            {/* Drugs */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Drugs</label>
                <button onClick={addDrug} className="text-xs font-semibold text-violet-600 dark:text-violet-400 flex items-center gap-1 hover:underline">
                  <RiAddLine /> Add Drug
                </button>
              </div>
              <div className="space-y-3">
                {drugs.map((drug, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400">Drug {i+1}</span>
                      {drugs.length > 1 && (
                        <button onClick={() => rmDrug(i)} className="text-red-400 hover:text-red-500 transition-colors">
                          <RiDeleteBinLine className="text-sm" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="col-span-2">
                        <input list={`drug-list-${i}`} value={drug.name} onChange={(e) => updateDrug(i,"name",e.target.value)}
                          placeholder="Drug name" className="input-field text-sm" />
                        <datalist id={`drug-list-${i}`}>
                          {DRUG_TEMPLATES.map((d) => <option key={d} value={d} />)}
                        </datalist>
                      </div>
                      <input value={drug.dose}     onChange={(e) => updateDrug(i,"dose",e.target.value)}     placeholder="Dose (e.g. 1 tab)"       className="input-field text-sm" />
                      <input value={drug.freq}     onChange={(e) => updateDrug(i,"freq",e.target.value)}     placeholder="Frequency (e.g. BD)"      className="input-field text-sm" />
                      <input value={drug.timing}   onChange={(e) => updateDrug(i,"timing",e.target.value)}   placeholder="Timing (e.g. After meals)" className="input-field text-sm" />
                      <input value={drug.duration} onChange={(e) => updateDrug(i,"duration",e.target.value)} placeholder="Duration (e.g. 7 days)"   className="input-field text-sm" />
                      <input value={drug.qty}      onChange={(e) => updateDrug(i,"qty",e.target.value)}      placeholder="Qty"                       className="input-field text-sm" type="number" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes + followup */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Doctor's Notes</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Special instructions…" className="input-field resize-none w-full text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Follow-up Date</label>
                <input type="date" value={followUp} onChange={(e) => setFollowUp(e.target.value)} className="input-field" />
              </div>
            </div>

            <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button onClick={onClose} className="btn-secondary flex-1 justify-center text-sm">Cancel</button>
              <button onClick={save}
                disabled={!patient || !diagnosis || !drugs[0].name}
                className="btn-primary flex-1 justify-center text-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100">
                <RiCheckboxCircleLine /> Save & Notify Patient
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function DoctorPrescriptions() {
  const [prescriptions, setPrescriptions] = useState(INITIAL_PRESCRIPTIONS);
  const [filter,  setFilter]  = useState("all");
  const [search,  setSearch]  = useState("");
  const [showNew, setShowNew] = useState(false);
  const [expanded,setExpanded]= useState(null);

  const filtered = prescriptions.filter((p) => {
    const matchFilter = filter==="all" || p.status===filter;
    const matchSearch = !search || p.patient.toLowerCase().includes(search.toLowerCase()) || p.diagnosis.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  function handleSave(data) {
    const newRx = {
      id: `RX-2026-${String(prescriptions.length+42).padStart(4,"0")}`,
      date: new Date().toISOString().split("T")[0],
      status: "active",
      ...data,
    };
    setPrescriptions((p) => [newRx, ...p]);
  }

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="doctor">
      <div className="p-6 space-y-6 max-w-5xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">Prescriptions</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              {prescriptions.filter(p=>p.status==="active").length} active · {prescriptions.length} total issued
            </p>
          </div>
          <button onClick={() => setShowNew(true)} className="btn-primary self-start"
            style={{ background:"linear-gradient(135deg,#7c3aed,#6d28d9)" }}>
            <RiAddLine /> New Prescription
          </button>
        </motion.div>

        {/* Filter + search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex gap-2">
            {[["all","All"],["active","Active"],["completed","Completed"]].map(([val,label]) => (
              <button key={val} onClick={() => setFilter(val)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all
                  ${filter===val ? "bg-violet-600 text-white" : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:border-violet-300"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-xs">
            <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patient or Rx ID…" className="input-field pl-10 w-full" />
          </div>
        </div>

        {/* Prescription list */}
        <div className="space-y-4">
          {filtered.map((rx, i) => {
            const ss     = STATUS_STYLE[rx.status];
            const isOpen = expanded===rx.id;
            return (
              <motion.div key={rx.id} initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">

                {/* Header */}
                <div className="flex items-start gap-4 p-5">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/30 flex items-center justify-center shrink-0">
                    <RiCapsuleLine className="text-violet-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs font-bold text-slate-400">{rx.id}</span>
                          <span className={`inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full ${ss.cls}`}>{ss.label}</span>
                        </div>
                        <div className="text-base font-bold text-slate-900 dark:text-white">{rx.patient}</div>
                        <div className="text-xs text-slate-400">{rx.diagnosis} · {formatDate(rx.date)}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button className="p-1.5 rounded-lg text-slate-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-950/20 transition-colors" title="Edit">
                          <RiEditLine className="text-base" />
                        </button>
                        <button className="p-1.5 rounded-lg text-slate-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950/20 transition-colors" title="Print">
                          <RiPrinterLine className="text-base" />
                        </button>
                        <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" title="Download">
                          <RiDownloadLine className="text-base" />
                        </button>
                      </div>
                    </div>

                    {/* Drug pills (collapsed) */}
                    {!isOpen && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {rx.drugs.map((d) => (
                          <span key={d.name} className="text-xs px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-300">
                            {d.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Expanded detail */}
                {isOpen && (
                  <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
                    className="border-t border-slate-50 dark:border-slate-800 px-5 pb-5 space-y-4">
                    <div className="pt-4 space-y-2">
                      {rx.drugs.map((drug) => (
                        <div key={drug.name} className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 text-xs">
                          <div className="sm:col-span-2">
                            <div className="font-bold text-slate-800 dark:text-slate-200">{drug.name}</div>
                            <div className="text-slate-400">{drug.dose} · {drug.freq}</div>
                          </div>
                          <div className="text-slate-500">{drug.timing}</div>
                          <div className="text-right text-slate-500">Qty: <span className="font-bold text-slate-700 dark:text-slate-200">{drug.qty}</span> · {drug.duration}</div>
                        </div>
                      ))}
                    </div>
                    {rx.notes && (
                      <div className="p-3 rounded-xl bg-primary-50/50 dark:bg-primary-950/20 border border-primary-100 dark:border-primary-900/50">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Notes</div>
                        <p className="text-sm text-slate-700 dark:text-slate-200">{rx.notes}</p>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <RiCalendarCheckLine className="text-primary-400" />
                      Follow-up: <span className="font-semibold text-slate-700 dark:text-slate-200">{formatDate(rx.followUp)}</span>
                    </div>
                  </motion.div>
                )}

                {/* Footer */}
                <div className="flex items-center gap-2 px-5 py-3 border-t border-slate-50 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30">
                  <button onClick={() => setExpanded(isOpen ? null : rx.id)}
                    className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline">
                    {isOpen ? "Hide details" : "View full details →"}
                  </button>
                  <span className="text-xs text-slate-300 dark:text-slate-700 ml-2">{rx.drugs.length} drug{rx.drugs.length>1?"s":""}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showNew && <NewRxModal onClose={() => setShowNew(false)} onSave={handleSave} />}
      </AnimatePresence>
    </DashboardLayout>
  );
}
