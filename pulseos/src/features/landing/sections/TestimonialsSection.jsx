import { motion } from "framer-motion";
import { RiDoubleQuotesL, RiStarFill } from "react-icons/ri";

const TESTIMONIALS = [
  {
    name: "Dr. Asha Menon",
    role: "Chief Medical Officer",
    quote: "PulseOS gave our teams one workflow instead of seven. The impact on patient throughput was immediate.",
  },
  {
    name: "Ritika Shah",
    role: "Operations Director",
    quote: "We reduced queue congestion dramatically and finally have a single source of truth for appointments and records.",
  },
  {
    name: "Naveen Rao",
    role: "Hospital Administrator",
    quote: "The analytics layer alone paid for itself in the first month. It is that clear and actionable.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden" aria-label="Testimonials">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 mb-5">
            <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Trusted by Care Leaders</span>
          </div>
          <h2 className="section-heading mb-4">What healthcare teams are saying</h2>
          <p className="section-subheading">The experience is designed to feel premium, calm, and highly reliable for both staff and patients.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-7 shadow-card backdrop-blur-xl"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <RiStarFill key={i} className="text-amber-400" />
                ))}
              </div>
              <div className="mb-4 text-primary-500">
                <RiDoubleQuotesL className="text-3xl" />
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-6">“{item.quote}”</p>
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">{item.name}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{item.role}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
