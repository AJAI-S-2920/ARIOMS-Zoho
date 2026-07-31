import { useState } from "react";
import { motion } from "framer-motion";
import {
  RiCapsuleLine, RiHeartPulseLine, RiCalendarCheckLine,
  RiFileTextLine, RiQrCodeLine, RiUserLine,
  RiSearchLine, RiDownloadLine, RiAlertLine,
  RiTimeLine, RiCheckboxCircleLine,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { formatDate } from "../../../utils/formatters";

const NAV_ITEMS = [
  { path: PATHS.PATIENT_DASHBOARD,     label: "Dashboard",     icon: RiHeartPulseLine    },
  { path: PATHS.PATIENT_APPOINTMENTS,  label: "Appointments",  icon: RiCalendarCheckLine },
  { path: PATHS.PATIENT_REPORTS,       label: "Reports",       icon: RiFileTextLine      },
  { path: PATHS.PATIENT_PRESCRIPTIONS, label: "Prescriptions", icon: RiCapsuleLine       },
  { path: PATHS.PATIENT_QR_CARD,       label: "Emergency Card",icon: RiQrCodeLine        },
  { path: "/patient/profile",          label: "Profile",       icon: RiUserLine          },
];

const PRESCRIPTIONS = [
  {
    id: 1, rxNo: "RX-2026-0041", doctor: "Dr. Ananya Sharma", date: "2026-07-28",
    diagnosis: "Hypertension Stage 1", status: "active",
    drugs: [
      { name: "Amlodipine 5mg",    dose: "1 tablet",  freq: "Once daily",    timing: "After breakfast",    qty: 30, refills: 2 },
      { name: "Atorvastatin 10mg", dose: "1 tablet",  freq: "Once daily",    timing: "At bedtime",         qty: 30, refills: 1 },
    ],
    notes: "Avoid grapefruit juice. Monitor BP weekly. Return if BP > 160/100.",
    followUp: "2026-08-28",
  },
  {
    id: 2, rxNo: "RX-2026-0028", doctor: "Dr. Kavya Iyer", date: "2026-07-20",
    diagnosis: "Tension Headache", status: "completed",
    drugs: [
      { name: "Paracetamol 500mg", dose: "1–2 tablets", freq: "Every 6h if needed", timing: "With water",   qty: 20, refills: 0 },
      { name: "Dicyclomine 10mg",  dose: "1 tablet",    freq: "Twice daily",        timing: "Before meals", qty: 10, refills: 0 },
    ],
    notes: "Rest adequately. Avoid screens. Follow-up if symptoms persist beyond 5 days.",
    followUp: "2026-07-25",
  },
  {
    id: 3, rxNo: "RX-2026-0015", doctor: "Dr. Ananya Sharma", date: "2026-07-05",
    diagnosis: "Hyperlipidaemia",   status: "active",
    drugs: [
      { name: "Rosuvastatin 10mg", dose: "1 tablet",  freq: "Once daily", timing: "Evening meal",  qty: 30, refills: 3 },
    ],
    notes: "Low-fat diet recommended. Lipid profile recheck in 3 months.",
    followUp: "2026-10-05",
  },
  {
    id: 4, rxNo: "RX-2026-0008", doctor: "Dr. Rajan Mehta", date: "2026-06-10",
    diagnosis: "Allergic Dermatitis", status: "completed",
    drugs: [
      { name: "Cetirizine 10mg",      dose: "1 tablet",     freq: "Once at night", timing: "Before sleep", qty: 14, refills: 0 },
      { name: "Betamethasone Cream",  dose: "Apply thinly",  freq: "Twice daily",   timing: "On affected area", qty: 1,  refills: 0 },
    ],
    notes: "Avoid known allergens. Keep skin moisturised.",
    followUp: "2026-06-24",
  },
];

const STATUS_STYLE = {
  active:    { cls: "bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400", dot: "bg-success-500",  label: "Active"    },
  completed: { cls: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",           dot: "bg-slate-400",   label: "Completed" },
  expired:   { cls: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",               dot: "bg-red-500",     label: "Expired"   },
};

export default function PatientPrescriptions() {
  const [filter,   setFilter]   = useState("all");
  const [search,   setSearch]   = useState("");
  const [expanded, setExpanded] = useState(null);

  const filtered = PRESCRIPTIONS.filter((p) => {
    const matchFilter = filter === "all" || p.status === filter;
    const matchSearch = !search || p.rxNo.toLowerCase().includes(search.toLowerCase()) || p.doctor.toLowerCase().includes(search.toLowerCase()) || p.diagnosis.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const activeCount = PRESCRIPTIONS.filter(p => p.status === "active").length;

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="patient">
      <div className="p-6 space-y-6 max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">My Prescriptions</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              {PRESCRIPTIONS.length} total · <span className="text-success-600 dark:text-success-400 font-semibold">{activeCount} active</span>
            </p>
          </div>
        </motion.div>

        {/* Active meds summary banner */}
        {activeCount > 0 && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PRESCRIPTIONS.filter(p => p.status === "active").flatMap(p => p.drugs).slice(0,3).map((drug, i) => (
              <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-card">
                <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-950/30 flex items-center justify-center shrink-0">
                  <RiCapsuleLine className="text-violet-500" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{drug.name}</div>
                  <div className="text-xs text-slate-400">{drug.freq}</div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Filters + search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex gap-2">
            {[["all","All"],["active","Active"],["completed","Past"]].map(([val,label]) => (
              <button key={val} onClick={() => setFilter(val)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all
                  ${filter === val ? "bg-primary-600 text-white" : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:border-primary-300"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-xs">
            <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search prescriptions…" className="input-field pl-10 w-full" />
          </div>
        </div>

        {/* Prescription cards */}
        <div className="space-y-4">
          {filtered.map((rx, i) => {
            const ss     = STATUS_STYLE[rx.status];
            const isOpen = expanded === rx.id;
            const lowRefill = rx.drugs.some(d => d.refills <= 1 && rx.status === "active");

            return (
              <motion.div key={rx.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">

                {/* Header */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 flex-wrap mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{rx.rxNo}</span>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full ${ss.cls}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${ss.dot}`} />{ss.label}
                        </span>
                      </div>
                      <div className="text-base font-bold text-slate-900 dark:text-white">{rx.diagnosis}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{rx.doctor} · Issued {formatDate(rx.date)}</div>
                    </div>
                    {lowRefill && (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 shrink-0">
                        <RiAlertLine className="text-amber-500 text-xs" />
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">Low refills</span>
                      </div>
                    )}
                  </div>

                  {/* Drug list (collapsed: summary) */}
                  {!isOpen && (
                    <div className="flex flex-wrap gap-2">
                      {rx.drugs.map((drug) => (
                        <span key={drug.name} className="text-xs px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                          {drug.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Drug list (expanded: detail) */}
                  {isOpen && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3 mt-2">
                      {rx.drugs.map((drug) => (
                        <div key={drug.name} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center shrink-0">
                                <RiCapsuleLine className="text-violet-500 text-sm" />
                              </div>
                              <div>
                                <div className="text-sm font-bold text-slate-900 dark:text-white">{drug.name}</div>
                                <div className="text-xs text-slate-400">{drug.dose} · {drug.freq}</div>
                              </div>
                            </div>
                            {rx.status === "active" && (
                              <div className="text-right shrink-0">
                                <div className={`text-xs font-semibold ${drug.refills <= 1 ? "text-amber-500" : "text-success-500"}`}>
                                  {drug.refills} refill{drug.refills !== 1 ? "s" : ""} left
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="mt-2 flex items-center gap-2">
                            <RiTimeLine className="text-slate-400 text-xs" />
                            <span className="text-xs text-slate-500 dark:text-slate-400">{drug.timing} · Qty: {drug.qty}</span>
                          </div>
                        </div>
                      ))}

                      {/* Notes + follow-up */}
                      <div className="p-4 rounded-xl bg-primary-50/50 dark:bg-primary-950/20 border border-primary-100 dark:border-primary-800/40">
                        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">Doctor's Notes</div>
                        <p className="text-sm text-slate-700 dark:text-slate-200">{rx.notes}</p>
                        <div className="flex items-center gap-1.5 mt-2">
                          <RiCalendarCheckLine className="text-primary-400 text-xs" />
                          <span className="text-xs text-slate-500">Follow-up: <span className="font-semibold text-slate-700 dark:text-slate-200">{formatDate(rx.followUp)}</span></span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 px-5 py-3 border-t border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                  <button onClick={() => setExpanded(isOpen ? null : rx.id)}
                    className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline">
                    {isOpen ? "Collapse" : "View details →"}
                  </button>
                  <div className="ml-auto flex gap-2">
                    <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary-300 font-medium transition-colors">
                      <RiDownloadLine /> Download
                    </button>
                    {rx.status === "active" && (
                      <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-medium transition-colors">
                        Request Refill
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
