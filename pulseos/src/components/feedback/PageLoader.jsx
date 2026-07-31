import { motion } from "framer-motion";

/**
 * Full-screen loading state shown during lazy chunk downloads.
 */
export default function PageLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 gap-4">
      {/* Animated pulse logo */}
      <div className="relative flex items-center justify-center">
        <motion.div
          className="absolute w-16 h-16 rounded-full bg-primary-500 opacity-20"
          animate={{ scale: [1, 1.8, 1], opacity: [0.2, 0, 0.2] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-success-500 flex items-center justify-center shadow-glow-primary">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Loading bar */}
      <div className="w-40 h-1 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-success-500 rounded-full"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <p className="text-slate-500 text-sm tracking-wide">Loading PulseOS…</p>
    </div>
  );
}
