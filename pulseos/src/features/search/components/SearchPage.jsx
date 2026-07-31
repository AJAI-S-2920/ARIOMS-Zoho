import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { RiSearchLine, RiHeartPulseLine, RiCalendarCheckLine, RiFileTextLine, RiCapsuleLine } from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { useAuth } from "../../../context/AuthContext";

const ITEMS = [
  { id: 1, title: "Appointments", description: "Book, reschedule, or review upcoming visits.", category: "Care", icon: RiCalendarCheckLine, path: PATHS.PATIENT_APPOINTMENTS },
  { id: 2, title: "Reports", description: "Open lab results and diagnostic summaries.", category: "Records", icon: RiFileTextLine, path: PATHS.PATIENT_REPORTS },
  { id: 3, title: "Prescriptions", description: "Review medicines and dosage instructions.", category: "Medication", icon: RiCapsuleLine, path: PATHS.PATIENT_PRESCRIPTIONS },
  { id: 4, title: "Emergency Card", description: "Access critical health details instantly.", category: "Safety", icon: RiHeartPulseLine, path: PATHS.PATIENT_QR_CARD },
];

const buildNavItems = (role) => {
  const map = {
    patient: [{ path: PATHS.PATIENT_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine }],
    doctor: [{ path: PATHS.DOCTOR_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine }],
    receptionist: [{ path: PATHS.RECEPTION_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine }],
    admin: [{ path: PATHS.ADMIN_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine }],
  };
  return map[role] || map.patient;
};

export default function SearchPage() {
  const { user } = useAuth();
  const role = user?.role || "patient";
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const term = query.toLowerCase();
    if (!term) return ITEMS;
    return ITEMS.filter((item) => [item.title, item.description, item.category].join(" ").toLowerCase().includes(term));
  }, [query]);

  return (
    <DashboardLayout navItems={buildNavItems(role)} role={role}>
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Search</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Find care tools, records, and patient workflows in seconds.</p>
        </motion.div>

        <div className="relative">
          <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search appointments, reports, prescriptions..."
            className="input-field pl-10"
          />
        </div>

        <div className="grid gap-3">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.id}
                href={item.path}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-card hover:border-primary-300 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/30 flex items-center justify-center shrink-0">
                    <Icon className="text-lg text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</h2>
                      <span className="text-[11px] uppercase tracking-wide text-slate-400">{item.category}</span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{item.description}</p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
