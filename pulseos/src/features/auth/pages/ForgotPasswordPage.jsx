import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RiHeartPulseLine, RiMailLine, RiArrowLeftLine, RiCheckboxCircleLine } from "react-icons/ri";
import { PATHS } from "../../../routes/paths";
import { validateEmail } from "../../../utils/validators";
import { useAuth } from "../../../context/AuthContext";

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const [email,     setEmail]     = useState("");
  const [error,     setError]     = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sent,      setSent]      = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const result = validateEmail(email);
    if (!result.valid) { setError(result.message); return; }
    setIsLoading(true);
    try {
      await forgotPassword({ email });
      setSent(true);
    } catch (err) {
      setError(err.message || "Unable to send reset link right now.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="w-full max-w-sm">

        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-success-500 flex items-center justify-center shadow-glow-primary">
            <RiHeartPulseLine className="text-white text-lg" />
          </div>
          <span className="text-xl font-black text-white">Pulse<span className="text-primary-400">OS</span></span>
        </div>

        {sent ? (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-success-500/10 border border-success-500/30 flex items-center justify-center mx-auto mb-6">
              <RiCheckboxCircleLine className="text-success-400 text-3xl" />
            </div>
            <h1 className="text-2xl font-black text-white mb-2">Check your email</h1>
            <p className="text-slate-400 text-sm mb-8">
              We sent a password reset link to <span className="text-white font-medium">{email}</span>.
              If it doesn't arrive, check your spam folder.
            </p>
            <Link to={PATHS.LOGIN} className="btn-primary w-full justify-center py-3 rounded-xl">
              Back to Sign In
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-black text-white mb-1">Forgot password?</h1>
            <p className="text-slate-400 text-sm mb-8">
              Enter your email and we'll send you a reset link.
            </p>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div>
                <label htmlFor="fp-email" className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Email address</label>
                <div className="relative">
                  <RiMailLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                  <input id="fp-email" type="email" autoComplete="email" value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(""); }}
                    placeholder="you@hospital.com"
                    className={`input-field pl-10 ${error ? "border-red-500/60" : ""}`} />
                </div>
                {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
              </div>
              <button type="submit" disabled={isLoading}
                className="btn-primary w-full py-3 rounded-xl disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100">
                {isLoading
                  ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/></svg>Sending…</span>
                  : "Send Reset Link"
                }
              </button>
            </form>
            <div className="mt-6 text-center">
              <Link to={PATHS.LOGIN} className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors">
                <RiArrowLeftLine /> Back to Sign In
              </Link>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
