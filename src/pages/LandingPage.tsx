import { motion } from 'framer-motion';
import { FaBrain, FaClock, FaShieldAlt, FaStethoscope, FaDatabase, FaArrowRight } from 'react-icons/fa';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const stats = [
  { value: '99.98%', label: 'uptime for critical operations' },
  { value: '40%', label: 'faster triage workflows' },
  { value: '24/7', label: 'AI-assisted care coordination' },
  { value: '150+', label: 'connected care facilities' },
];

const features = [
  {
    icon: FaBrain,
    title: 'AI Care Intelligence',
    text: 'Predictive insights, smart routing, and operational guidance that keep teams ahead of demand.',
  },
  {
    icon: FaClock,
    title: 'Real-Time Queue Control',
    text: 'Coordinate patient flow, reduce bottlenecks, and empower reception teams with live visibility.',
  },
  {
    icon: FaShieldAlt,
    title: 'Zero-Trust Security',
    text: 'Secure authentication, role-based access, and compliance-ready audit trails by design.',
  },
  {
    icon: FaDatabase,
    title: 'Unified Clinical Data',
    text: 'Keep appointments, records, prescriptions, and communications synchronized across every touchpoint.',
  },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen text-slate-100">
      <Navbar />

      <main>
        <section className="relative overflow-hidden px-6 py-24 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200">
                <FaStethoscope />
                Enterprise healthcare orchestration
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
                The intelligent operating system for modern care delivery.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-slate-300">
                PulseOS unifies admissions, appointments, care collaboration, analytics, and intelligent workflows into one secure platform designed for growth.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 font-semibold text-white shadow-glow transition hover:opacity-90">
                  Schedule a Live Demo
                  <FaArrowRight />
                </a>
                <a href="#platform" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:bg-white/10">
                  Explore Platform
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-blue-950/40 backdrop-blur-2xl"
            >
              <div className="rounded-[1.5rem] border border-cyan-400/20 bg-slate-950/70 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Care Command Center</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Real-time patient operations</h2>
                  </div>
                  <div className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-300">
                    Live
                  </div>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Queue health</p>
                    <p className="mt-2 text-3xl font-semibold text-white">92%</p>
                    <p className="mt-1 text-sm text-emerald-300">within target SLA</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">AI triage score</p>
                    <p className="mt-2 text-3xl font-semibold text-white">+18%</p>
                    <p className="mt-1 text-sm text-cyan-300">accuracy improvement</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="platform" className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Platform capabilities</p>
                <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Purpose-built for operators, clinicians, and administrators.</h2>
              </div>
              <p className="max-w-2xl text-slate-300">Every module is designed to reduce friction, improve visibility, and support care teams from intake through recovery.</p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-7 shadow-lg shadow-slate-950/20"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 text-cyan-200">
                      <Icon className="text-xl" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{feature.text}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="impact" className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-800/80 p-8 shadow-2xl shadow-blue-950/30 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Operational impact</p>
                <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">A connected experience for every stakeholder.</h2>
                <p className="mt-4 max-w-xl text-slate-300">
                  From first touch to follow-up care, PulseOS empowers hospitals to reduce delays, improve satisfaction, and drive better clinical outcomes.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="text-3xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="px-6 py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Why PulseOS</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">A platform that scales with your care model.</h2>
              <p className="mt-4 text-slate-300">
                PulseOS blends secure infrastructure, intuitive UX, and workflow intelligence to help providers deliver faster, smarter, and more compassionate care.
              </p>
            </div>
            <div id="contact" className="rounded-[2rem] border border-cyan-400/20 bg-cyan-500/10 p-8 backdrop-blur-xl">
              <h3 className="text-2xl font-semibold text-white">Ready to modernize your operations?</h3>
              <p className="mt-3 text-slate-300">Deploy a secure, scalable operating system for your healthcare network and launch with confidence.</p>
              <a href="mailto:hello@pulseos.ai" className="mt-6 inline-flex items-center rounded-full bg-white px-5 py-3 font-semibold text-slate-900 transition hover:bg-slate-100">
                hello@pulseos.ai
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
