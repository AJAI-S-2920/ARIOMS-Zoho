import { motion } from "framer-motion";
import {
  RiHeartPulseLine,
  RiCheckboxCircleLine,
  RiLeafLine,
  RiTeamLine,
} from "react-icons/ri";
import { Link } from "react-router-dom";
import { PATHS } from "../../../routes/paths";

const CATALYST_SERVICES = [
  { name: "Catalyst Authentication",  desc: "Secure SSO, role-based access" },
  { name: "Catalyst Data Store",      desc: "Relational tables, normalized schema" },
  { name: "Catalyst Functions",       desc: "Serverless business logic & queue engine" },
  { name: "Catalyst File Store",      desc: "Medical reports & prescription storage" },
  { name: "Catalyst Cache",           desc: "Queue state, dashboard counters" },
  { name: "Catalyst Search",          desc: "Full-text patient & doctor lookup" },
  { name: "Catalyst Notifications",   desc: "Appointment & queue alerts" },
  { name: "Catalyst Cron",            desc: "Daily reminders & data archival" },
];

const PRINCIPLES = [
  { icon: RiCheckboxCircleLine, title: "Clean Architecture",   desc: "Feature-based folder structure, separated UI / business logic / data layers, zero code duplication." },
  { icon: RiLeafLine,           title: "Sustainability",       desc: "Serverless Catalyst Functions scale to zero — zero idle cost, carbon-efficient cloud infrastructure." },
  { icon: RiTeamLine,           title: "Built for Teams",      desc: "Role-specific dashboards for patients, doctors, receptionists, and admins — purpose-built UX for each." },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden"
      aria-label="About PulseOS"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: text ── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
              bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 mb-6"
            >
              <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
                About the Platform
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-black tracking-tight
              text-slate-900 dark:text-white leading-tight mb-6"
            >
              Not a hospital app.{" "}
              <span className="text-gradient-health">An operating system.</span>
            </h2>

            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
              PulseOS was built because existing healthcare software fragments workflows across
              a dozen disconnected tools. We designed a unified OS from the ground up — with
              Zoho Catalyst as the backbone — so every role operates from a single source of truth.
            </p>

            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
              From the moment a patient books an appointment to the moment their discharge summary
              is signed, PulseOS handles it — with real-time data, audit trails, and zero paperwork.
            </p>

            {/* Principles */}
            <div className="flex flex-col gap-5 mb-10">
              {PRINCIPLES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-primary-50 dark:bg-primary-950/40
                    flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <Icon className="text-primary-500 text-base" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-white text-sm mb-0.5">{title}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <Link to={PATHS.REGISTER} className="btn-primary">
              <RiHeartPulseLine />
              Get Started with PulseOS
            </Link>
          </motion.div>

          {/* ── Right: Catalyst services card ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            {/* Glowing background card */}
            <div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br
                from-primary-500/10 to-success-500/10 blur-xl"
              aria-hidden="true"
            />

            <div className="relative bg-slate-900 dark:bg-slate-800/80 rounded-2xl
              border border-slate-700/50 p-8 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-7 pb-5 border-b border-slate-700/50">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-success-500
                  flex items-center justify-center shadow-glow-primary"
                >
                  <RiHeartPulseLine className="text-white text-lg" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Zoho Catalyst Services</div>
                  <div className="text-slate-400 text-xs">Powering PulseOS at every layer</div>
                </div>
                {/* Live indicator */}
                <div className="ml-auto flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-success-400" />
                  </span>
                  <span className="text-xs text-success-400 font-medium">Live</span>
                </div>
              </div>

              {/* Services list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CATALYST_SERVICES.map(({ name, desc }, i) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-2.5 p-3 rounded-xl
                      bg-slate-800/60 dark:bg-slate-700/40
                      border border-slate-700/50 hover:border-primary-600/40
                      transition-colors duration-200 group"
                  >
                    <RiCheckboxCircleLine className="text-success-400 text-base shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-white text-xs font-semibold leading-snug">{name}</div>
                      <div className="text-slate-400 text-2xs mt-0.5">{desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Footer note */}
              <div className="mt-6 pt-5 border-t border-slate-700/50">
                <p className="text-slate-500 text-xs text-center">
                  Every Catalyst service is used where it provides real, measurable business value —
                  not for checkbox compliance.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
