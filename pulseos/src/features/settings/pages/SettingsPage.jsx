import { useState } from "react";
import { motion } from "framer-motion";
import {
  RiBellLine, RiShieldCheckLine, RiPaletteLine,
  RiGlobalLine, RiDatabaseLine, RiSaveLine,
  RiCheckLine, RiHeartPulseLine, RiUserLine,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { useTheme } from "../../../context/ThemeContext";
import { useAuth } from "../../../context/AuthContext";

const buildNavItems = (role) => {
  const base = [
    { path: `/${role}/profile`, label: "Profile",  icon: RiUserLine      },
    { path: PATHS.SETTINGS,     label: "Settings",  icon: RiShieldCheckLine},
  ];
  if (role === "admin") return [
    { path: PATHS.ADMIN_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine },
    ...base,
  ];
  if (role === "doctor") return [
    { path: PATHS.DOCTOR_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine },
    ...base,
  ];
  if (role === "patient") return [
    { path: PATHS.PATIENT_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine },
    ...base,
  ];
  return [
    { path: PATHS.RECEPTION_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine },
    ...base,
  ];
};

const SECTIONS = [
  { id: "appearance",    icon: RiPaletteLine,    label: "Appearance"    },
  { id: "notifications", icon: RiBellLine,       label: "Notifications" },
  { id: "security",      icon: RiShieldCheckLine,label: "Security"      },
  { id: "language",      icon: RiGlobalLine,     label: "Language"      },
  { id: "data",          icon: RiDatabaseLine,   label: "Data & Privacy"},
];

export default function SettingsPage() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const role = user?.role || "patient";

  const [active,  setActive]  = useState("appearance");
  const [saved,   setSaved]   = useState(false);

  const [notifications, setNotifications] = useState({
    appointments: true, queue: true, prescriptions: true,
    reports: true, marketing: false, digest: true,
  });

  const [security, setSecurity] = useState({
    twoFactor: false, sessionTimeout: "30",
  });

  const [language, setLanguage] = useState("en");

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function toggleNotif(key) {
    setNotifications((p) => ({ ...p, [key]: !p[key] }));
  }

  return (
    <DashboardLayout navItems={buildNavItems(role)} role={role}>
      <div className="p-6 max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Manage your account preferences</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* Sidebar nav */}
          <div className="lg:w-56 shrink-0">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-2 space-y-1">
              {SECTIONS.map((s) => {
                const Icon = s.icon;
                return (
                  <button key={s.id} onClick={() => setActive(s.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all
                      ${active === s.id
                        ? "bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}>
                    <Icon className="text-base shrink-0" />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content panel */}
          <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-6">

            {/* Appearance */}
            {active === "appearance" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Appearance</h2>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Theme</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { id: "light", label: "Light", preview: "bg-white border-slate-200" },
                      { id: "dark",  label: "Dark",  preview: "bg-slate-900 border-slate-700" },
                    ].map((t) => (
                      <button key={t.id} onClick={() => theme !== t.id && toggleTheme()}
                        className={`flex flex-col items-start p-4 rounded-xl border-2 transition-all
                          ${theme === t.id
                            ? "border-primary-500 bg-primary-50 dark:bg-primary-950/30"
                            : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                          }`}>
                        <div className={`w-full h-12 rounded-lg border ${t.preview} mb-3`} />
                        <div className="flex items-center justify-between w-full">
                          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{t.label}</span>
                          {theme === t.id && <RiCheckLine className="text-primary-500 text-base" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Accent Color</label>
                  <div className="flex gap-3 flex-wrap">
                    {["#3b82f6","#7c3aed","#16a34a","#d97706","#ec4899","#06b6d4"].map((color) => (
                      <button key={color} title={color}
                        className="w-8 h-8 rounded-full ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 ring-transparent hover:ring-slate-400 transition-all"
                        style={{ background: color }} />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Font Size</label>
                  <select className="input-field w-48">
                    <option>Small</option>
                    <option selected>Medium</option>
                    <option>Large</option>
                  </select>
                </div>
              </motion.div>
            )}

            {/* Notifications */}
            {active === "notifications" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    { key: "appointments", label: "Appointment reminders",       desc: "Get notified 24h and 1h before appointments" },
                    { key: "queue",        label: "Queue updates",               desc: "Alerts when your token is about to be called" },
                    { key: "prescriptions",label: "Prescription ready",          desc: "Notify when a new prescription is issued"     },
                    { key: "reports",      label: "Report available",            desc: "Notify when test results are uploaded"        },
                    { key: "digest",       label: "Daily digest",                desc: "Summary of all activity each morning"         },
                    { key: "marketing",    label: "Product updates & news",      desc: "Occasional PulseOS feature announcements"     },
                  ].map(({ key, label, desc }) => (
                    <div key={key} className="flex items-start justify-between gap-4 py-3 border-b border-slate-50 dark:border-slate-800 last:border-0">
                      <div>
                        <div className="text-sm font-semibold text-slate-800 dark:text-white">{label}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{desc}</div>
                      </div>
                      <button onClick={() => toggleNotif(key)} aria-pressed={notifications[key]}
                        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors duration-200
                          ${notifications[key] ? "bg-primary-500" : "bg-slate-200 dark:bg-slate-700"}`}>
                        <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200
                          ${notifications[key] ? "translate-x-5" : "translate-x-0"}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Security */}
            {active === "security" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Security</h2>

                <div className="flex items-start justify-between gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-white">Two-Factor Authentication</div>
                    <div className="text-xs text-slate-400 mt-0.5">Add an extra layer of security to your account via Zoho Catalyst Auth</div>
                  </div>
                  <button onClick={() => setSecurity((p) => ({ ...p, twoFactor: !p.twoFactor }))}
                    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors duration-200
                      ${security.twoFactor ? "bg-primary-500" : "bg-slate-200 dark:bg-slate-700"}`}>
                    <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200
                      ${security.twoFactor ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Session Timeout</label>
                  <select value={security.sessionTimeout} onChange={(e) => setSecurity((p) => ({ ...p, sessionTimeout: e.target.value }))}
                    className="input-field w-48">
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="480">8 hours</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Change Password</label>
                  <div className="space-y-3 max-w-sm">
                    <input type="password" placeholder="Current password" className="input-field" />
                    <input type="password" placeholder="New password" className="input-field" />
                    <input type="password" placeholder="Confirm new password" className="input-field" />
                    <button className="btn-primary text-sm">Update Password</button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Language */}
            {active === "language" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Language & Region</h2>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Display Language</label>
                  <select value={language} onChange={(e) => setLanguage(e.target.value)} className="input-field w-56">
                    <option value="en">English</option>
                    <option value="hi">हिंदी (Hindi)</option>
                    <option value="ta">தமிழ் (Tamil)</option>
                    <option value="te">తెలుగు (Telugu)</option>
                    <option value="ml">മലയാളം (Malayalam)</option>
                    <option value="kn">ಕನ್ನಡ (Kannada)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Timezone</label>
                  <select className="input-field w-56">
                    <option>Asia/Kolkata (IST +05:30)</option>
                    <option>UTC</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Date Format</label>
                  <select className="input-field w-56">
                    <option>DD MMM YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
              </motion.div>
            )}

            {/* Data */}
            {active === "data" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Data & Privacy</h2>
                <div className="space-y-4">
                  {[
                    { label: "Download my data",   desc: "Export all your records as a ZIP archive",  btn: "Request Export",   btnCls: "btn-secondary" },
                    { label: "Delete my account",  desc: "Permanently remove your account and all associated data", btn: "Delete Account", btnCls: "px-4 py-2 rounded-xl text-sm font-semibold bg-red-50 dark:bg-red-950/30 text-red-600 border border-red-200 dark:border-red-800 hover:bg-red-100 transition-colors" },
                  ].map(({ label, desc, btn, btnCls }) => (
                    <div key={label} className="flex items-start justify-between gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="text-sm font-semibold text-slate-800 dark:text-white">{label}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{desc}</div>
                      </div>
                      <button className={btnCls}>{btn}</button>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs text-slate-400 leading-relaxed">
                  Your data is stored securely on Zoho Catalyst Data Store and File Store, encrypted at rest and in transit.
                  PulseOS complies with applicable healthcare data protection regulations.
                </div>
              </motion.div>
            )}

            {/* Save button */}
            <div className="flex items-center justify-end gap-3 mt-8 pt-5 border-t border-slate-100 dark:border-slate-800">
              {saved && (
                <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-1.5 text-success-600 dark:text-success-400 text-sm font-medium">
                  <RiCheckLine /> Saved
                </motion.div>
              )}
              <button onClick={save} className="btn-primary text-sm">
                <RiSaveLine /> Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
