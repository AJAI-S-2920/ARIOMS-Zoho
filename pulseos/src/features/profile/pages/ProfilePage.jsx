import { useState } from "react";
import { motion } from "framer-motion";
import {
  RiUserLine, RiMailLine, RiPhoneLine, RiCalendarLine,
  RiHeartPulseLine, RiEditLine, RiSaveLine, RiCheckLine,
  RiCameraLine, RiMapPinLine, RiShieldCheckLine,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { useAuth } from "../../../context/AuthContext";
import { getInitials } from "../../../utils/formatters";
import { BLOOD_GROUPS, SPECIALIZATIONS, ROLES } from "../../../config/constants";

const buildNavItems = (role) => {
  const map = {
    patient:      [{ path: PATHS.PATIENT_DASHBOARD,    label: "Dashboard", icon: RiHeartPulseLine }, { path: "/patient/profile",    label: "Profile", icon: RiUserLine }],
    doctor:       [{ path: PATHS.DOCTOR_DASHBOARD,     label: "Dashboard", icon: RiHeartPulseLine }, { path: "/doctor/profile",     label: "Profile", icon: RiUserLine }],
    receptionist: [{ path: PATHS.RECEPTION_DASHBOARD,  label: "Dashboard", icon: RiHeartPulseLine }, { path: "/reception/profile",  label: "Profile", icon: RiUserLine }],
    admin:        [{ path: PATHS.ADMIN_DASHBOARD,      label: "Dashboard", icon: RiHeartPulseLine }, { path: "/admin/profile",      label: "Profile", icon: RiUserLine }],
  };
  return map[role] || map.patient;
};

const ROLE_GRADIENT = {
  patient:      "from-primary-500 to-primary-600",
  doctor:       "from-violet-500 to-violet-600",
  receptionist: "from-amber-500 to-amber-600",
  admin:        "from-success-500 to-success-600",
};

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const role = user?.role || "patient";

  const [editing, setEditing] = useState(false);
  const [saved,   setSaved]   = useState(false);

  const [form, setForm] = useState({
    name:           user?.name || "",
    email:          user?.email || "",
    phone:          "+91 98765 43210",
    dob:            "1990-05-15",
    gender:         "male",
    bloodGroup:     "O+",
    address:        "12, MG Road, Bengaluru, Karnataka 560001",
    specialization: role === ROLES.DOCTOR ? "Cardiology" : "",
    experience:     role === ROLES.DOCTOR ? "8" : "",
    licenseNo:      role === ROLES.DOCTOR ? "MCI-2018-KA-04521" : "",
    emergencyName:  "Lakshmi Patel",
    emergencyPhone: "+91 98765 00001",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function handleSave() {
    updateProfile({ name: form.name, email: form.email });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const gradientClass = ROLE_GRADIENT[role] || ROLE_GRADIENT.patient;

  return (
    <DashboardLayout navItems={buildNavItems(role)} role={role}>
      <div className="p-6 max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">My Profile</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Manage your personal information</p>
          </div>
          <div className="flex items-center gap-3">
            {saved && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex items-center gap-1.5 text-success-600 dark:text-success-400 text-sm font-medium">
                <RiCheckLine /> Saved
              </motion.div>
            )}
            {editing ? (
              <button onClick={handleSave} className="btn-primary text-sm">
                <RiSaveLine /> Save Changes
              </button>
            ) : (
              <button onClick={() => setEditing(true)} className="btn-secondary text-sm">
                <RiEditLine /> Edit Profile
              </button>
            )}
          </div>
        </motion.div>

        {/* Avatar card */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${gradientClass}
                flex items-center justify-center text-white text-2xl font-black shadow-lg`}>
                {getInitials(form.name)}
              </div>
              {editing && (
                <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white dark:bg-slate-800
                  border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center
                  text-slate-500 hover:text-primary-500 transition-colors shadow">
                  <RiCameraLine className="text-sm" />
                </button>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xl font-black text-slate-900 dark:text-white">{form.name}</div>
              <div className="text-slate-500 dark:text-slate-400 text-sm capitalize mt-0.5">{role} · PulseOS</div>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${gradientClass}`}>
                  <RiShieldCheckLine /> Verified Account
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  ID: {user?.id || "usr_001"}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Personal info */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-6">
          <h2 className="font-bold text-slate-900 dark:text-white text-base mb-5 flex items-center gap-2">
            <RiUserLine className="text-primary-500" /> Personal Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { label: "Full Name",     name: "name",       type: "text",  icon: RiUserLine,     col: 2 },
              { label: "Email Address", name: "email",      type: "email", icon: RiMailLine          },
              { label: "Phone Number",  name: "phone",      type: "tel",   icon: RiPhoneLine         },
              { label: "Date of Birth", name: "dob",        type: "date",  icon: RiCalendarLine      },
              { label: "Address",       name: "address",    type: "text",  icon: RiMapPinLine, col: 2  },
            ].map(({ label, name, type, icon: Icon, col }) => (
              <div key={name} className={col === 2 ? "sm:col-span-2" : ""}>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">{label}</label>
                {editing ? (
                  <div className="relative">
                    <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-sm" />
                    <input name={name} type={type} value={form[name]} onChange={handleChange}
                      className="input-field pl-10" />
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 px-1">
                    <Icon className="text-slate-400 text-sm shrink-0" />
                    {form[name] || <span className="text-slate-400 italic">Not set</span>}
                  </div>
                )}
              </div>
            ))}

            {/* Gender */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Gender</label>
              {editing ? (
                <select name="gender" value={form.gender} onChange={handleChange} className="input-field">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other / Prefer not to say</option>
                </select>
              ) : (
                <div className="text-sm text-slate-700 dark:text-slate-200 capitalize px-1">{form.gender}</div>
              )}
            </div>

            {/* Blood group (patient / doctor) */}
            {role !== ROLES.ADMIN && (
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Blood Group</label>
                {editing ? (
                  <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} className="input-field">
                    {BLOOD_GROUPS.map((bg) => <option key={bg}>{bg}</option>)}
                  </select>
                ) : (
                  <div className="text-sm text-slate-700 dark:text-slate-200 px-1">{form.bloodGroup}</div>
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Doctor-specific fields */}
        {role === ROLES.DOCTOR && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-6">
            <h2 className="font-bold text-slate-900 dark:text-white text-base mb-5 flex items-center gap-2">
              <RiShieldCheckLine className="text-violet-500" /> Professional Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { label: "Specialization", name: "specialization", type: "select", options: SPECIALIZATIONS },
                { label: "Experience (Years)", name: "experience",     type: "number" },
                { label: "Medical License No.",name: "licenseNo",      type: "text", col: 2 },
              ].map(({ label, name, type, options, col }) => (
                <div key={name} className={col === 2 ? "sm:col-span-2" : ""}>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">{label}</label>
                  {editing ? (
                    type === "select" ? (
                      <select name={name} value={form[name]} onChange={handleChange} className="input-field">
                        {options.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input name={name} type={type} value={form[name]} onChange={handleChange} className="input-field" />
                    )
                  ) : (
                    <div className="text-sm text-slate-700 dark:text-slate-200 px-1">{form[name] || <span className="text-slate-400 italic">Not set</span>}</div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Emergency contacts (patient) */}
        {role === ROLES.PATIENT && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-6">
            <h2 className="font-bold text-slate-900 dark:text-white text-base mb-5 flex items-center gap-2">
              <RiHeartPulseLine className="text-red-500" /> Emergency Contact
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Contact Name</label>
                {editing
                  ? <input name="emergencyName" type="text" value={form.emergencyName} onChange={handleChange} className="input-field" />
                  : <div className="text-sm text-slate-700 dark:text-slate-200 px-1">{form.emergencyName}</div>
                }
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Contact Phone</label>
                {editing
                  ? <input name="emergencyPhone" type="tel" value={form.emergencyPhone} onChange={handleChange} className="input-field" />
                  : <div className="text-sm text-slate-700 dark:text-slate-200 px-1">{form.emergencyPhone}</div>
                }
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </DashboardLayout>
  );
}
