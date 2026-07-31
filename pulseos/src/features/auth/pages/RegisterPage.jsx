import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RiHeartPulseLine, RiUserLine, RiMailLine, RiLockPasswordLine,
  RiEyeLine, RiEyeOffLine, RiArrowRightLine, RiCheckLine,
} from "react-icons/ri";
import { useAuth } from "../../../context/AuthContext";
import { PATHS, ROLE_HOME } from "../../../routes/paths";
import { validateEmail, validatePassword, validateRequired } from "../../../utils/validators";
import { ROLES, ROLE_LABELS } from "../../../config/constants";

const ROLE_OPTIONS = [
  { value: ROLES.PATIENT,      label: ROLE_LABELS.patient,      desc: "Book appointments & view records"  },
  { value: ROLES.DOCTOR,       label: ROLE_LABELS.doctor,       desc: "Manage patients & prescriptions"   },
  { value: ROLES.RECEPTIONIST, label: ROLE_LABELS.receptionist, desc: "Queue & reception management"      },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate     = useNavigate();

  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", confirm: "", role: ROLES.PATIENT });
  const [errors,      setErrors]      = useState({});
  const [showPwd,     setShowPwd]     = useState(false);
  const [showCfm,     setShowCfm]     = useState(false);
  const [isLoading,   setIsLoading]   = useState(false);
  const [globalError, setGlobalError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
    setGlobalError("");
  }

  function validate() {
    const errs = {};
    const fn = validateRequired(form.firstName, "First name");
    const ln = validateRequired(form.lastName,  "Last name");
    const em = validateEmail(form.email);
    const pw = validatePassword(form.password);
    if (!fn.valid) errs.firstName = fn.message;
    if (!ln.valid) errs.lastName  = ln.message;
    if (!em.valid) errs.email     = em.message;
    if (!pw.valid) errs.password  = pw.message;
    if (form.password !== form.confirm) errs.confirm = "Passwords do not match.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      await register({
        email: form.email,
        password: form.password,
        firstName: form.firstName,
        lastName: form.lastName,
        role: form.role,
      });
      navigate(ROLE_HOME[form.role], { replace: true });
    } catch (err) {
      setGlobalError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const pwStrength = (() => {
    const p = form.password; if (!p) return 0;
    let s = 0;
    if (p.length >= 8)          s++;
    if (/[A-Z]/.test(p))        s++;
    if (/[0-9]/.test(p))        s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][pwStrength];
  const strengthColor = ["", "bg-red-500", "bg-amber-500", "bg-blue-500", "bg-success-500"][pwStrength];
  const strengthText  = ["", "text-red-400", "text-amber-400", "text-blue-400", "text-success-400"][pwStrength];

  return (
    <div className="min-h-screen bg-slate-950 flex">

      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-success-900/40 via-slate-900 to-slate-950" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-1/4 -right-20 w-80 h-80 rounded-full bg-success-500/10 blur-3xl" />
        <div className="absolute bottom-1/3 -left-20 w-80 h-80 rounded-full bg-primary-500/10 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-success-500 flex items-center justify-center shadow-glow-primary">
            <RiHeartPulseLine className="text-white text-xl" />
          </div>
          <div>
            <div className="text-xl font-black text-white">Pulse<span className="text-primary-400">OS</span></div>
            <div className="text-2xs text-slate-400 uppercase tracking-wider font-medium">Healthcare OS</div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10">
          <h2 className="text-4xl font-black text-white leading-tight mb-4">
            Healthcare starts <span className="text-gradient-health">with you.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Join thousands of patients, doctors, and healthcare workers using PulseOS to deliver better care — faster.
          </p>
          {["Free to start, no credit card required", "Your data is encrypted end-to-end", "Access from any device, anywhere"].map((t) => (
            <div key={t} className="flex items-center gap-3 mb-3">
              <div className="w-5 h-5 rounded-full bg-success-500/20 border border-success-500/40 flex items-center justify-center shrink-0">
                <RiCheckLine className="text-success-400 text-xs" />
              </div>
              <span className="text-slate-300 text-sm">{t}</span>
            </div>
          ))}
        </motion.div>

        <div className="relative z-10">
          <p className="text-slate-500 text-xs">Built on Zoho Catalyst · Zoho Campus Program</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 overflow-y-auto">
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-success-500 flex items-center justify-center">
            <RiHeartPulseLine className="text-white" />
          </div>
          <span className="text-lg font-black text-white">Pulse<span className="text-primary-400">OS</span></span>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-sm w-full mx-auto">
          <h1 className="text-2xl font-black text-white mb-1">Create account</h1>
          <p className="text-slate-400 text-sm mb-8">Get started with PulseOS for free</p>

          {globalError && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm mb-6">
              <span className="shrink-0">⚠</span> {globalError}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

            {/* Role selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">I am a</label>
              <div className="grid grid-cols-3 gap-2">
                {ROLE_OPTIONS.map((opt) => (
                  <button key={opt.value} type="button" onClick={() => setForm((p) => ({ ...p, role: opt.value }))}
                    className={`flex flex-col items-center gap-1 px-2 py-3 rounded-xl border transition-all duration-200 text-xs font-medium
                      ${form.role === opt.value
                        ? "border-primary-500 bg-primary-500/10 text-primary-300"
                        : "border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600 hover:text-slate-200"}`}>
                    <span className="font-bold">{opt.label}</span>
                    <span className="text-2xs opacity-70 leading-tight text-center">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="firstName" className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">First</label>
                <div className="relative">
                  <RiUserLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                  <input id="firstName" name="firstName" type="text" autoComplete="given-name" value={form.firstName} onChange={handleChange}
                    placeholder="John" className={`input-field pl-9 ${errors.firstName ? "border-red-500/60" : ""}`} />
                </div>
                {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label htmlFor="lastName" className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Last</label>
                <input id="lastName" name="lastName" type="text" autoComplete="family-name" value={form.lastName} onChange={handleChange}
                  placeholder="Doe" className={`input-field ${errors.lastName ? "border-red-500/60" : ""}`} />
                {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>}
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Email</label>
              <div className="relative">
                <RiMailLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input id="reg-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange}
                  placeholder="you@hospital.com" className={`input-field pl-10 ${errors.email ? "border-red-500/60" : ""}`} />
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-pwd" className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Password</label>
              <div className="relative">
                <RiLockPasswordLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input id="reg-pwd" name="password" type={showPwd ? "text" : "password"} autoComplete="new-password"
                  value={form.password} onChange={handleChange} placeholder="8+ chars, uppercase, number, symbol"
                  className={`input-field pl-10 pr-10 ${errors.password ? "border-red-500/60" : ""}`} />
                <button type="button" onClick={() => setShowPwd((v) => !v)} aria-label="Toggle"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                  {showPwd ? <RiEyeOffLine /> : <RiEyeLine />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= pwStrength ? strengthColor : "bg-slate-700"}`} />
                    ))}
                  </div>
                  <span className={`text-xs font-medium ${strengthText}`}>{strengthLabel}</span>
                </div>
              )}
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Confirm */}
            <div>
              <label htmlFor="confirm" className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Confirm password</label>
              <div className="relative">
                <RiLockPasswordLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input id="confirm" name="confirm" type={showCfm ? "text" : "password"} autoComplete="new-password"
                  value={form.confirm} onChange={handleChange} placeholder="Re-enter password"
                  className={`input-field pl-10 pr-10 ${errors.confirm ? "border-red-500/60" : ""}`} />
                <button type="button" onClick={() => setShowCfm((v) => !v)} aria-label="Toggle"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                  {showCfm ? <RiEyeOffLine /> : <RiEyeLine />}
                </button>
              </div>
              {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm}</p>}
            </div>

            <button type="submit" disabled={isLoading}
              className="btn-primary w-full py-3 rounded-xl mt-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100">
              {isLoading
                ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/></svg>Creating account…</span>
                : <span className="flex items-center justify-center gap-2">Create Account <RiArrowRightLine /></span>
              }
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{" "}
            <Link to={PATHS.LOGIN} className="text-primary-400 hover:text-primary-300 font-medium transition-colors">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
