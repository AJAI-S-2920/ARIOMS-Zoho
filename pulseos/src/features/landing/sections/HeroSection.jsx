import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RiHeartPulseLine,
  RiArrowRightLine,
  RiPlayCircleLine,
  RiShieldCheckLine,
  RiTimeLine,
  RiUserHeartLine,
} from "react-icons/ri";
import { PATHS } from "../../../routes/paths";

const TRUST_BADGES = [
  { icon: RiShieldCheckLine, label: "HIPAA Compliant" },
  { icon: RiTimeLine,        label: "99.9% Uptime" },
  { icon: RiUserHeartLine,   label: "50K+ Patients Served" },
];

// Animated ECG pulse path — uses <path> so framer-motion pathLength works correctly
function ECGLine() {
  return (
    <svg viewBox="0 0 400 80" className="w-full h-16 opacity-30" aria-hidden="true">
      <defs>
        <linearGradient id="ecgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#3b82f6" stopOpacity="0" />
          <stop offset="40%"  stopColor="#3b82f6" />
          <stop offset="70%"  stopColor="#22c55e" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M0,40 L60,40 L70,10 L80,70 L90,10 L100,50 L110,40 L160,40 L170,15 L180,65 L190,15 L200,45 L210,40 L400,40"
        fill="none"
        stroke="url(#ecgGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
      />
    </svg>
  );
}

// Floating metric card
function MetricCard({ value, label, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="glass-card px-5 py-4 text-center min-w-[120px]"
    >
      <div className={`text-2xl font-black ${color}`}>{value}</div>
      <div className="text-xs text-white/60 mt-0.5 font-medium">{label}</div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden
        bg-slate-950"
      aria-label="Hero section"
    >
      {/* ── Background layers ── */}
      <div className="absolute inset-0 bg-grid-pattern" aria-hidden="true" />

      {/* Gradient orbs */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full
          bg-primary-600/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full
          bg-success-500/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[600px] h-[600px] rounded-full
          bg-primary-500/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="section-container relative z-10 pt-28 pb-20">
        <div className="max-w-4xl mx-auto text-center">

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full
              bg-primary-500/10 border border-primary-500/20 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success-400" />
            </span>
            <span className="text-sm font-medium text-primary-300">
              Now live on Zoho Catalyst — Built for the future of healthcare
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-none mb-6"
          >
            The Intelligent{" "}
            <br className="hidden sm:block" />
            <span className="text-gradient-health">Healthcare OS</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            PulseOS unifies patient care, doctor workflows, appointment scheduling,
            smart queue management, and real-time analytics into one powerful platform —
            designed to run hospitals at enterprise scale.
          </motion.p>

          {/* ECG line */}
          <div className="max-w-lg mx-auto -mb-4">
            <ECGLine />
          </div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <Link
              to={PATHS.REGISTER}
              className="btn-primary text-base px-8 py-4 rounded-2xl shadow-glow-primary group"
            >
              <RiHeartPulseLine className="text-lg" />
              Start for Free
              <RiArrowRightLine className="text-base group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-secondary text-base px-8 py-4 rounded-2xl
                !bg-white/5 !border-white/20 !text-white hover:!bg-white/10 hover:!border-white/30 group"
            >
              <RiPlayCircleLine className="text-lg text-primary-400" />
              See how it works
            </button>
          </motion.div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <MetricCard value="50K+"   label="Patients"       color="text-primary-400"  delay={0.55} />
            <MetricCard value="1,200+" label="Doctors"        color="text-success-400"  delay={0.60} />
            <MetricCard value="98%"    label="Satisfaction"   color="text-amber-400"    delay={0.65} />
            <MetricCard value="< 2min" label="Avg Wait Drop"  color="text-primary-300"  delay={0.70} />
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-slate-500">
                <Icon className="text-success-500 text-base shrink-0" />
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div
        className="absolute bottom-0 inset-x-0 h-32
          bg-gradient-to-t from-white dark:from-slate-950 to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
