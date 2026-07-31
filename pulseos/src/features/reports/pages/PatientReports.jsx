import { useState } from "react";
import { motion } from "framer-motion";
import {
  RiFileTextLine, RiDownloadLine, RiSearchLine,
  RiHeartPulseLine, RiCalendarCheckLine, RiCapsuleLine,
  RiQrCodeLine, RiUserLine, RiEyeLine,
  RiAlertLine, RiCheckboxCircleLine, RiFlaskLine,
  RiMicroscopeLine, RiRadioButtonLine,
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

const REPORTS = [
  {
    id: 1, name: "CBC Complete Blood Count", type: "lab", date: "2026-07-20",
    doctor: "Dr. Ananya Sharma", status: "abnormal", size: "1.2 MB",
    summary: "WBC, RBC, Haemoglobin levels reviewed. Platelet count slightly below normal range.",
    findings: [
      { name: "Haemoglobin",  value: "11.8 g/dL",  range: "13.0–17.0",  flag: "low"    },
      { name: "WBC",          value: "7,200 /μL",   range: "4,500–11,000", flag: "normal" },
      { name: "Platelets",    value: "142,000 /μL", range: "150,000–400,000", flag: "low" },
      { name: "RBC",          value: "4.5 M/μL",   range: "4.5–5.9",    flag: "normal" },
    ],
  },
  {
    id: 2, name: "Chest X-Ray PA View", type: "radiology", date: "2026-07-15",
    doctor: "Dr. Kavya Iyer", status: "normal", size: "4.8 MB",
    summary: "No active lung pathology detected. Heart size normal. Costophrenic angles clear.",
    findings: [
      { name: "Lung Fields",  value: "Clear",    range: "—", flag: "normal" },
      { name: "Heart Size",   value: "Normal",   range: "—", flag: "normal" },
      { name: "Diaphragm",    value: "Normal",   range: "—", flag: "normal" },
    ],
  },
  {
    id: 3, name: "Lipid Profile", type: "lab", date: "2026-07-10",
    doctor: "Dr. Ananya Sharma", status: "abnormal", size: "0.8 MB",
    summary: "LDL cholesterol elevated. Recommended dietary changes and follow-up in 3 months.",
    findings: [
      { name: "Total Cholesterol", value: "228 mg/dL", range: "< 200",      flag: "high"   },
      { name: "LDL",               value: "158 mg/dL", range: "< 100",      flag: "high"   },
      { name: "HDL",               value: "42 mg/dL",  range: "> 60",       flag: "low"    },
      { name: "Triglycerides",     value: "180 mg/dL", range: "< 150",      flag: "high"   },
    ],
  },
  {
    id: 4, name: "ECG 12-Lead Report", type: "cardiology", date: "2026-07-05",
    doctor: "Dr. Ananya Sharma", status: "normal", size: "2.1 MB",
    summary: "Normal sinus rhythm. No ST-T changes. PR and QRS intervals within normal limits.",
    findings: [
      { name: "Heart Rate",  value: "74 bpm",   range: "60–100",  flag: "normal" },
      { name: "Rhythm",      value: "Normal",   range: "—",       flag: "normal" },
      { name: "QRS",         value: "88 ms",    range: "< 120",   flag: "normal" },
    ],
  },
  {
    id: 5, name: "HbA1c Diabetes Screening", type: "lab", date: "2026-06-20",
    doctor: "Dr. Ananya Sharma", status: "normal", size: "0.5 MB",
    summary: "Blood sugar control is satisfactory. Continue current management.",
    findings: [
      { name: "HbA1c",       value: "5.6 %",    range: "< 5.7",   flag: "normal" },
      { name: "Fasting BS",  value: "92 mg/dL", range: "70–99",   flag: "normal" },
    ],
  },
];

const TYPE_STYLE = {
  lab:        { icon: RiFlaskLine,       bg: "bg-primary-50 dark:bg-primary-950/30",  text: "text-primary-500",  label: "Lab"        },
  radiology:  { icon: RiRadioButtonLine,  bg: "bg-violet-50 dark:bg-violet-950/30",   text: "text-violet-500",   label: "Radiology"  },
  cardiology: { icon: RiHeartPulseLine,  bg: "bg-red-50 dark:bg-red-950/30",         text: "text-red-500",      label: "Cardiology" },
  pathology:  { icon: RiMicroscopeLine,  bg: "bg-amber-50 dark:bg-amber-950/30",     text: "text-amber-500",    label: "Pathology"  },
};

const FLAG_STYLE = {
  normal: { cls: "text-success-600 dark:text-success-400 bg-success-50 dark:bg-success-950/30", icon: RiCheckboxCircleLine },
  high:   { cls: "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30",                icon: RiAlertLine          },
  low:    { cls: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30",        icon: RiAlertLine          },
};

const STATUS_STYLE = {
  normal:   { cls: "bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400" },
  abnormal: { cls: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"                 },
  reviewed: { cls: "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400" },
};

export default function PatientReports() {
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("all");
  const [expanded, setExpanded] = useState(null);

  const filtered = REPORTS.filter((r) => {
    const matchFilter = filter === "all" || r.type === filter || r.status === filter;
    const matchSearch = !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.doctor.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="patient">
      <div className="p-6 space-y-6 max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">Medical Reports</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{REPORTS.length} reports · {REPORTS.filter(r => r.status === "abnormal").length} require attention</p>
          </div>
        </motion.div>

        {/* Abnormal alert */}
        {REPORTS.some(r => r.status === "abnormal") && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="flex items-start gap-3 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
            <RiAlertLine className="text-amber-500 text-lg shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 dark:text-amber-300">
              <span className="font-semibold">2 reports have abnormal values.</span> Please review them and consult your doctor at the next visit.
            </p>
          </motion.div>
        )}

        {/* Filters + search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-wrap gap-2">
            {[["all","All"],["lab","Lab"],["radiology","Radiology"],["cardiology","Cardiology"],["abnormal","Abnormal"]].map(([val,label]) => (
              <button key={val} onClick={() => setFilter(val)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all
                  ${filter === val ? "bg-primary-600 text-white" : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:border-primary-300"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-xs">
            <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reports…" className="input-field pl-10 w-full" />
          </div>
        </div>

        {/* Report cards */}
        <div className="space-y-4">
          {filtered.map((report, i) => {
            const ts   = TYPE_STYLE[report.type] || TYPE_STYLE.lab;
            const ss   = STATUS_STYLE[report.status];
            const Icon = ts.icon;
            const isOpen = expanded === report.id;
            return (
              <motion.div key={report.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">

                {/* Card header */}
                <div className="flex items-start gap-4 p-5">
                  <div className={`w-11 h-11 rounded-xl ${ts.bg} flex items-center justify-center shrink-0`}>
                    <Icon className={`text-lg ${ts.text}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{report.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{report.doctor} · {formatDate(report.date)} · {report.size}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full capitalize ${ss.cls}`}>
                          {report.status}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 capitalize`}>
                          {ts.label}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{report.summary}</p>
                  </div>
                </div>

                {/* Findings (expandable) */}
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    className="border-t border-slate-50 dark:border-slate-800 px-5 pb-5 pt-4">
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Findings</div>
                    <div className="space-y-2">
                      {report.findings.map((f) => {
                        const fs = FLAG_STYLE[f.flag];
                        const FIcon = fs.icon;
                        return (
                          <div key={f.name} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                            <FIcon className={`text-base shrink-0 ${fs.cls.split(" ")[0]}`} />
                            <div className="flex-1 text-sm text-slate-700 dark:text-slate-200 font-medium">{f.name}</div>
                            <div className={`text-xs font-bold px-2 py-0.5 rounded-full ${fs.cls}`}>{f.value}</div>
                            <div className="text-xs text-slate-400 hidden sm:block">Ref: {f.range}</div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 px-5 py-3 border-t border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                  <button onClick={() => setExpanded(isOpen ? null : report.id)}
                    className="flex items-center gap-1.5 text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline">
                    <RiEyeLine /> {isOpen ? "Hide findings" : "View findings"}
                  </button>
                  <div className="ml-auto flex items-center gap-2">
                    <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary-300 font-medium transition-colors">
                      <RiDownloadLine /> Download PDF
                    </button>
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
