import { motion } from "framer-motion";
import { RiMailLine, RiPhoneLine, RiMapPinLine } from "react-icons/ri";
import { APP } from "../../../config/constants";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-950" aria-label="Contact">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-primary-600 via-blue-600 to-cyan-500 p-8 text-white shadow-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider">Let’s build better care</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight mb-4">Ready to modernize your healthcare experience?</h2>
            <p className="text-sm sm:text-base leading-relaxed text-blue-50/90">
              Whether you are launching a new clinic or transforming an established hospital, PulseOS can help you move faster with less friction.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 p-8 backdrop-blur-xl shadow-card"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-primary-50 dark:bg-primary-950/40 flex items-center justify-center shrink-0">
                  <RiMailLine className="text-primary-500 text-lg" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">Email</div>
                  <a href={`mailto:${APP.SUPPORT_EMAIL}`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-500">{APP.SUPPORT_EMAIL}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-primary-50 dark:bg-primary-950/40 flex items-center justify-center shrink-0">
                  <RiPhoneLine className="text-primary-500 text-lg" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">Phone</div>
                  <a href="tel:+919999999999" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-500">+91 99 9999 9999</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-primary-50 dark:bg-primary-950/40 flex items-center justify-center shrink-0">
                  <RiMapPinLine className="text-primary-500 text-lg" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">Location</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Bengaluru, India · Global deployment ready</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
