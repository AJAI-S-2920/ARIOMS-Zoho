import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  RiHospitalLine,
  RiUserHeartLine,
  RiTimeLine,
  RiBarChartLine,
} from "react-icons/ri";

const STATS = [
  {
    icon:    RiHospitalLine,
    value:   120,
    suffix:  "+",
    label:   "Hospitals Onboarded",
    desc:    "Across 8 states",
    color:   "text-primary-500",
    bgColor: "bg-primary-50 dark:bg-primary-950/40",
  },
  {
    icon:    RiUserHeartLine,
    value:   50000,
    suffix:  "+",
    label:   "Patients Managed",
    desc:    "Active records in Catalyst Data Store",
    color:   "text-success-500",
    bgColor: "bg-success-50 dark:bg-success-950/30",
  },
  {
    icon:    RiTimeLine,
    value:   68,
    suffix:  "%",
    label:   "Reduction in Wait Times",
    desc:    "Measured across Smart Queue deployments",
    color:   "text-amber-500",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
  },
  {
    icon:    RiBarChartLine,
    value:   99.9,
    suffix:  "%",
    label:   "Platform Uptime",
    desc:    "Powered by Zoho Catalyst infrastructure",
    color:   "text-violet-500",
    bgColor: "bg-violet-50 dark:bg-violet-950/30",
  },
];

function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const isDecimal = !Number.isInteger(target);
    const steps  = 60;
    const step   = target / steps;
    const interval = duration / steps;
    let current = 0;
    let frame;

    const tick = () => {
      current += step;
      if (current >= target) {
        setCount(target);
        return;
      }
      setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      frame = setTimeout(tick, interval);
    };

    frame = setTimeout(tick, interval);
    return () => clearTimeout(frame);
  }, [target, duration, start]);

  return count;
}

function StatCard({ stat, animate }) {
  const count = useCountUp(stat.value, 1600, animate);
  const Icon  = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="flex flex-col items-center text-center p-8 rounded-2xl
        bg-white dark:bg-slate-900
        border border-slate-100 dark:border-slate-800
        shadow-card hover:shadow-card-hover
        transition-all duration-300 group"
    >
      <div className={`w-14 h-14 rounded-2xl ${stat.bgColor} flex items-center justify-center mb-5
        group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon className={`text-2xl ${stat.color}`} aria-hidden="true" />
      </div>
      <div className={`text-4xl lg:text-5xl font-black ${stat.color} mb-2 tabular-nums`}>
        {Number.isInteger(stat.value) ? count.toLocaleString() : count.toFixed(1)}{stat.suffix}
      </div>
      <div className="text-base font-bold text-slate-800 dark:text-white mb-1">
        {stat.label}
      </div>
      <div className="text-sm text-slate-400 dark:text-slate-500">
        {stat.desc}
      </div>
    </motion.div>
  );
}

export default function StatisticsSection() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="statistics"
      className="py-24 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden"
      aria-label="Statistics"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-success-50/30
          dark:from-primary-950/20 dark:to-success-950/10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="section-container relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-success-50 dark:bg-success-950/40 border border-success-200 dark:border-success-800 mb-5"
          >
            <span className="text-xs font-semibold text-success-600 dark:text-success-400 uppercase tracking-wider">
              Proven at Scale
            </span>
          </div>
          <h2 className="section-heading mb-4">
            Numbers that{" "}
            <span className="text-gradient-health">speak for themselves.</span>
          </h2>
          <p className="section-subheading">
            Real outcomes from hospitals running PulseOS in production, measured
            against pre-deployment baselines.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {STATS.map((stat) => (
            <StatCard key={stat.label} stat={stat} animate={inView} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-sm text-slate-400 dark:text-slate-500 mt-10"
        >
          * Metrics from pilot deployments. Individual results may vary based on hospital size and workflow adoption.
        </motion.p>
      </div>
    </section>
  );
}
