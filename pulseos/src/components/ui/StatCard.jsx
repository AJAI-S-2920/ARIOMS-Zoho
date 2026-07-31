import { motion } from "framer-motion";
import { RiArrowUpLine, RiArrowDownLine } from "react-icons/ri";

/**
 * Reusable KPI stat card used across all role dashboards.
 */
export default function StatCard({ icon: Icon, label, value, change, changeLabel, color = "primary", index = 0 }) {
  const colorMap = {
    primary:  { bg: "bg-primary-50 dark:bg-primary-950/40",  icon: "text-primary-500",  badge: "text-primary-600 bg-primary-50 dark:bg-primary-950/50 dark:text-primary-400" },
    success:  { bg: "bg-success-50 dark:bg-success-950/30",  icon: "text-success-500",  badge: "text-success-700 bg-success-50 dark:bg-success-950/50 dark:text-success-400" },
    violet:   { bg: "bg-violet-50 dark:bg-violet-950/30",    icon: "text-violet-500",   badge: "text-violet-700 bg-violet-50 dark:bg-violet-950/50 dark:text-violet-400"   },
    amber:    { bg: "bg-amber-50 dark:bg-amber-950/30",      icon: "text-amber-500",    badge: "text-amber-700 bg-amber-50 dark:bg-amber-950/50 dark:text-amber-400"       },
    danger:   { bg: "bg-red-50 dark:bg-red-950/30",          icon: "text-red-500",      badge: "text-red-700 bg-red-50 dark:bg-red-950/50 dark:text-red-400"               },
    cyan:     { bg: "bg-cyan-50 dark:bg-cyan-950/30",        icon: "text-cyan-500",     badge: "text-cyan-700 bg-cyan-50 dark:bg-cyan-950/50 dark:text-cyan-400"           },
  };
  const c = colorMap[color] || colorMap.primary;
  const isPositive = change > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="bg-white dark:bg-slate-900 rounded-2xl p-5
        border border-slate-100 dark:border-slate-800
        shadow-card hover:shadow-card-hover transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center`}>
          <Icon className={`text-xl ${c.icon}`} />
        </div>
        {change !== undefined && (
          <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs font-semibold ${c.badge}`}>
            {isPositive ? <RiArrowUpLine /> : <RiArrowDownLine />}
            {Math.abs(change)}%
          </span>
        )}
      </div>
      <div className="text-2xl font-black text-slate-900 dark:text-white mb-1">{value}</div>
      <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</div>
      {changeLabel && (
        <div className="text-xs text-slate-400 dark:text-slate-500 mt-1">{changeLabel}</div>
      )}
    </motion.div>
  );
}
