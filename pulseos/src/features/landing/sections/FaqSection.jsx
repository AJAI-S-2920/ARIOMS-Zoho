import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiAddLine, RiSubtractLine } from "react-icons/ri";

const FAQS = [
  {
    question: "Can PulseOS be deployed for both clinics and large hospitals?",
    answer: "Yes. The platform is built to scale across single-site clinics, multi-specialty hospitals, and distributed care networks.",
  },
  {
    question: "Does it support patient self-service workflows?",
    answer: "Absolutely. Patients can book appointments, view reports, access prescriptions, and manage emergency information from a modern portal.",
  },
  {
    question: "How secure is the platform?",
    answer: "PulseOS is designed with role-based access control, encrypted storage, audit trails, and secure authentication built in from day one.",
  },
  {
    question: "Can it integrate with existing hospital systems?",
    answer: "The architecture is modular and API-friendly, making it suitable for phased adoption and future integrations with legacy systems.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 bg-slate-50/70 dark:bg-slate-900/40" aria-label="FAQ">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 mb-5 backdrop-blur-xl">
            <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Frequently Asked Questions</span>
          </div>
          <h2 className="section-heading mb-4">Everything you need to know</h2>
          <p className="section-subheading">A high-level view of how the platform fits into modern healthcare operations.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 shadow-sm backdrop-blur-xl"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-semibold text-slate-900 dark:text-white">{item.question}</span>
                  {isOpen ? <RiSubtractLine className="text-primary-500" /> : <RiAddLine className="text-slate-500" />}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
