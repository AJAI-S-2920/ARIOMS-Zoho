import { motion } from "framer-motion";
import {
  RiCalendarCheckLine,
  RiHeartPulseLine,
  RiUserHeartLine,
  RiShieldCheckLine,
  RiBarChartBoxLine,
  RiQrCodeLine,
} from "react-icons/ri";

const SERVICES = [
  {
    icon: RiCalendarCheckLine,
    title: "Care Coordination",
    desc: "Streamlined scheduling, intelligent reminders, and real-time task orchestration for every department.",
  },
  {
    icon: RiHeartPulseLine,
    title: "Clinical Workflows",
    desc: "Unified patient journeys from intake to discharge with secure, role-aware collaboration.",
  },
  {
    icon: RiUserHeartLine,
    title: "Patient Experience",
    desc: "Personalized portals, self-service booking, and proactive communication that feels effortless.",
  },
  {
    icon: RiShieldCheckLine,
    title: "Secure Operations",
    desc: "Built-in governance, audit trails, and compliance-ready controls for modern healthcare teams.",
  },
  {
    icon: RiBarChartBoxLine,
    title: "Revenue Intelligence",
    desc: "Actionable dashboards for utilization, revenue leakage, wait times, and staffing trends.",
  },
  {
    icon: RiQrCodeLine,
    title: "Emergency Readiness",
    desc: "Instant access to critical medical data with QR-powered emergency profiles and rapid handoff.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-slate-50/80 dark:bg-slate-900/40 relative overflow-hidden" aria-label="Services">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_55%)]" aria-hidden="true" />
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 mb-5 shadow-sm backdrop-blur-xl">
            <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Enterprise Services</span>
          </div>
          <h2 className="section-heading mb-4">
            Designed for modern care teams that need <span className="text-gradient-health">speed and trust</span>.
          </h2>
          <p className="section-subheading">
            From front-desk operations to executive reporting, PulseOS helps healthcare organizations deliver better care with less friction.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative rounded-3xl border border-white/60 dark:border-slate-800/70 bg-white/70 dark:bg-slate-900/70 p-7 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-cyan-500 flex items-center justify-center mb-5 shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform">
                  <Icon className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{service.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
