import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RiHeartPulseLine, RiMailLine, RiLockPasswordLine,
  RiEyeLine, RiEyeOffLine, RiArrowRightLine, RiShieldCheckLine,
} from "react-icons/ri";
import { useAuth } from "../../../context/AuthContext";
import { PATHS, ROLE_HOME } from "../../../routes/paths";
import { validateEmail, validateRequired } from "../../../utils/validators";

const DEMO_ACCOUNTS = [
  { role: "patient",      email: "patient@pulseos.health",   label: "Patient",      color: "bg-primary-500" },
  { role: "doctor",       email: "doctor@pulseos.health",    label: "Doctor",        color: "bg-violet-500"  },
  { role: "receptionist", email: "reception@pulseos.health", label: "Receptionist",  color: "bg-amber-500"   },
  { role: "admin",        email: "admin@pulseos.health",     label: "Admin",         color: "bg-success-500" },
];

const ROLE_MAP = {
  "patient@pulseos.health":     "patient",
  "doctor@pulseos.health":      "doctor",
  "reception@pulseos.health":   "receptionist",
  "admin@pulseos.health":       "admin",
};

export default function LoginPage() {
  const { login }  = useAuth();
  const navigate   = useNavigate();
  const location   = useLocation();
  const from       = location.state?.from?.pathname || null;

  const [form,        setForm]        = useState({ email: "", password: "" });
  const [errors,      setErrors]      = useState({});
  const [showPwd,     setShowPwd]     = useState(false);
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
    const em = validateEmail(form.email);
    const pw = validateRequired(form.password, "Password");
    if (!em.valid) errs.email    = em.message;
    if (!pw.valid) errs.password = pw.message;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      const authUser = await login({ email: form.email, password: form.password });
      const role = authUser?.role || ROLE_MAP[form.email.toLowerCase()];
      if (!role) throw new Error("No account found. Use a demo account below.");
      navigate(from || ROLE_HOME[role], { replace: true });
    } catch (err) {
      setGlobalError(err.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function fillDemo(acc) {
    setForm({ email: acc.email, password: "Demo@1234" });
    setErrors({});
    setGlobalError("");
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">

      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-slate-900 to-slate-950" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-1/3 -left-24 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-success-500/10 blur-3xl" />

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
            Your patients are <span className="text-gradient-health">waiting.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Sign in to access your dashboard — appointments, queues, records, and analytics in one intelligent platform.
          </p>
          {["Role-based dashboards for every team member", "Real-time queue and notification engine", "Secure records powered by Zoho Catalyst"].map((t) => (
            <div key={t} className="flex items-center gap-3 mb-3">
              <RiShieldCheckLine className="text-success-400 text-lg shrink-0" />
              <span className="text-slate-300 text-sm">{t}</span>
            </div>
          ))}
        </motion.div>

        <div className="relative z-10">
          <p className="text-slate-500 text-xs">Built on Zoho Catalyst · HIPAA-minded security · 99.9% uptime</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12">
        <div className="lg:hidden flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-success-500 flex items-center justify-center">
            <RiHeartPulseLine className="text-white" />
          </div>
          <span className="text-lg font-black text-white">Pulse<span className="text-primary-400">OS</span></span>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-sm w-full mx-auto">
          <h1 className="text-2xl font-black text-white mb-1">Welcome back</h1>
          <p className="text-slate-400 text-sm mb-8">Sign in to your PulseOS account</p>

          {globalError && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm mb-6">
              <span className="shrink-0">⚠</span> {globalError}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Email</label>
              <div className="relative">
                <RiMailLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange}
                  placeholder="you@hospital.com"
                  className={`input-field pl-10 ${errors.email ? "border-red-500/60" : ""}`} />
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
                <Link to={PATHS.FORGOT_PWD} className="text-xs text-primary-400 hover:text-primary-300 transition-colors">Forgot password?</Link>
              </div>
              <div className="relative">
                <RiLockPasswordLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input id="password" name="password" type={showPwd ? "text" : "password"} autoComplete="current-password"
                  value={form.password} onChange={handleChange} placeholder="••••••••"
                  className={`input-field pl-10 pr-10 ${errors.password ? "border-red-500/60" : ""}`} />
                <button type="button" onClick={() => setShowPwd((v) => !v)} aria-label="Toggle password"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                  {showPwd ? <RiEyeOffLine /> : <RiEyeLine />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            <button type="submit" disabled={isLoading}
              className="btn-primary w-full py-3 rounded-xl disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100">
              {isLoading
                ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/></svg>Signing in…</span>
                : <span className="flex items-center justify-center gap-2">Sign In <RiArrowRightLine /></span>
              }
            </button>
          </form>

          {/* Demo accounts */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-slate-500 text-xs font-medium">Quick demo login</span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          <div className="grid grid-cols-2 gap-2 mb-8">
            {DEMO_ACCOUNTS.map((acc) => (
              <button key={acc.role} type="button" onClick={() => fillDemo(acc)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-slate-800/70 border border-slate-700/60
                  hover:border-primary-600/50 text-slate-300 hover:text-white text-xs font-medium transition-all duration-200">
                <span className={`w-2 h-2 rounded-full ${acc.color} shrink-0`} />
                {acc.label}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-slate-500">
            New to PulseOS?{" "}
            <Link to={PATHS.REGISTER} className="text-primary-400 hover:text-primary-300 font-medium transition-colors">Create an account</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
