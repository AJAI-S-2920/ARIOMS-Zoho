import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  RiCalendarCheckLine,
  RiGroupLine,
  RiQrCodeLine,
  RiFileTextLine,
  RiBarChartBoxLine,
  RiBellLine,
  RiSearchLine,
  RiShieldCheckLine,
} from "react-icons/ri";

const FEATURES = [
  {
    icon: RiCalendarCheckLine,
    color:   "from-blue-500 to-blue-600",
    glow:    "group-hover:shadow-blue-500/25",
    title:   "Smart Appointment Scheduling",
    desc:    "AI-assisted slot suggestion, conflict detection, and automated reminders. Patients self-book in under 60 seconds.",
    tag:     "Core",
  },
  {
    icon: RiGroupLine,
    color:   "from-violet-500 to-violet-600",
    glow:    "group-hover:shadow-violet-500/25",
    title:   "Intelligent Queue Engine",
    desc:    "Real-time token management with dynamic prioritization for emergencies. Cuts average patient wait time by 68%.",
    tag:     "AI-Powered",
  },
  {
    icon: RiQrCodeLine,
    color:   "from-emerald-500 to-emerald-600",
    glow:    "group-hover:shadow-emerald-500/25",
    title:   "Emergency QR Medical Card",
    desc:    "One scan reveals blood group, allergies, current medications, and emergency contacts — critical in seconds.",
    tag:     "Life-Saving",
  },
  {
    icon: RiFileTextLine,
    color:   "from-orange-500 to-orange-600",
    glow:    "group-hover:shadow-orange-500/25",
    title:   "Digital Prescriptions",
    desc:    "Structured e-prescriptions with drug interaction warnings. Stored securely, accessible by authorized parties only.",
    tag:     "Secure",
  },
  {
    icon: RiBarChartBoxLine,
    color:   "from-primary-500 to-primary-600",
    glow:    "group-hover:shadow-primary-500/25",
    title:   "Real-Time Analytics",
    desc:    "Live dashboards for occupancy, revenue, patient flow, and clinical outcomes. Drill down by department, doctor, or period.",
    tag:     "Insights",
  },
  {
    icon: RiBellLine,
    color:   "from-pink-500 to-pink-600",
    glow:    "group-hover:shadow-pink-500/25",
    title:   "Multi-Channel Notifications",
    desc:    "Push, in-app, and email notifications for appointment reminders, queue calls, and prescription readiness.",
    tag:     "Engagement",
  },
  {
    icon: RiSearchLine,
    color:   "from-cyan-500 to-cyan-600",
    glow:    "group-hover:shadow-cyan-500/25",
    title:   "Global Search",
    desc:    "Catalyst-powered full-text search across patients, doctors, appointments, and records — results in under 200ms.",
    tag:     "Speed",
  },
  {
    icon: RiShieldCheckLine,
    color:   "from-success-500 to-success-600",
    glow:    "group-hover:shadow-success-500/25",
    title:   "Enterprise Security",
    desc:    "Role-based access control, end-to-end encryption for file uploads, audit logs, and Catalyst Auth — zero-trust by design.",
    tag:     "Compliance",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function FeaturesSection() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="features"
      className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden"
      aria-label="Features"
    >
      {/* Subtle background dot pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-50 dark:opacity-30" aria-hidden="true" />

      <div className="section-container relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-primary-50 dark:bg-primary-950/50 border border-primary-200 dark:border-primary-800 mb-5"
          >
            <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
              Platform Capabilities
            </span>
          </div>
          <h2 className="section-heading mb-4">
            Everything a hospital needs.{" "}
            <span className="text-gradient-health">Nothing it doesn't.</span>
          </h2>
          <p className="section-subheading">
            PulseOS covers every touchpoint from patient registration to discharge summary —
            with Zoho Catalyst powering the infrastructure at every layer.
          </p>
        </motion.div>

        {/* Feature cards grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className={`group relative flex flex-col gap-4 p-6 rounded-2xl
                  bg-white dark:bg-slate-900
                  border border-slate-100 dark:border-slate-800
                  shadow-card hover:shadow-card-hover
                  transition-all duration-300 cursor-default overflow-hidden`}
              >
                {/* Top gradient accent line */}
                <div className={`absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color}
                  flex items-center justify-center shadow-lg ${feature.glow}
                  transition-shadow duration-300 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="text-white text-xl" aria-hidden="true" />
                </div>

                {/* Tag */}
                <span className="inline-flex items-center px-2.5 py-0.5 text-2xs font-bold
                  rounded-full bg-slate-100 dark:bg-slate-800
                  text-slate-500 dark:text-slate-400 uppercase tracking-wider w-fit"
                >
                  {feature.tag}
                </span>

                {/* Text */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
