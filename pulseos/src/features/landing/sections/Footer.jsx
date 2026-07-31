import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RiHeartPulseLine,
  RiGithubLine,
  RiLinkedinLine,
  RiTwitterXLine,
  RiMailLine,
  RiArrowUpLine,
} from "react-icons/ri";
import { PATHS } from "../../../routes/paths";
import { APP } from "../../../config/constants";

const FOOTER_LINKS = {
  Product: [
    { label: "Features",      href: "#features"   },
    { label: "Statistics",    href: "#statistics"  },
    { label: "About",         href: "#about"       },
    { label: "Pricing",       href: "#"            },
    { label: "Changelog",     href: "#"            },
  ],
  Platform: [
    { label: "Patient Portal",      to: PATHS.REGISTER },
    { label: "Doctor Dashboard",    to: PATHS.REGISTER },
    { label: "Admin Console",       to: PATHS.REGISTER },
    { label: "Reception Desk",      to: PATHS.REGISTER },
    { label: "Emergency QR Card",   to: PATHS.REGISTER },
  ],
  Company: [
    { label: "Built on Zoho Catalyst", href: "https://catalyst.zoho.com", external: true },
    { label: "Campus Program",         href: "#" },
    { label: "Privacy Policy",         href: "#" },
    { label: "Terms of Service",       href: "#" },
    { label: "Cookie Policy",          href: "#" },
  ],
};

const SOCIAL_LINKS = [
  { icon: RiGithubLine,   label: "GitHub",   href: "https://github.com" },
  { icon: RiLinkedinLine, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: RiTwitterXLine, label: "Twitter",  href: "https://x.com" },
  { icon: RiMailLine,     label: "Email",    href: `mailto:${APP.SUPPORT_EMAIL}` },
];

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-slate-950 border-t border-slate-800/60"
      aria-label="Site footer"
    >
      <div className="section-container pt-16 pb-10">

        {/* ── Top: brand + links ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to={PATHS.LANDING} className="flex items-center gap-2.5 mb-5 w-fit group" aria-label="PulseOS">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-success-500
                flex items-center justify-center shadow-glow-primary
                group-hover:shadow-glow-success transition-shadow duration-300"
              >
                <RiHeartPulseLine className="text-white text-lg" />
              </div>
              <span className="text-xl font-black text-white">
                Pulse<span className="text-primary-400">OS</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              {APP.TAGLINE}. Built for Zoho Catalyst Campus Program — designed to
              launch as a commercial healthcare SaaS.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center
                    text-slate-400 hover:text-white
                    bg-slate-800/60 hover:bg-primary-600
                    border border-slate-700/50 hover:border-primary-500
                    transition-all duration-200"
                >
                  <Icon className="text-base" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-white font-bold text-sm mb-5">{group}</h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link
                        to={link.to}
                        className="text-sm text-slate-400 hover:text-primary-400 transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        onClick={link.href.startsWith("#") && !link.href.includes("-")
                          ? (e) => { e.preventDefault(); document.getElementById(link.href.slice(1))?.scrollIntoView({ behavior: "smooth" }); }
                          : undefined
                        }
                        className="text-sm text-slate-400 hover:text-primary-400 transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Catalyst badge strip ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-3 py-5
            border-y border-slate-800/60 mb-8"
        >
          {[
            "Catalyst Auth", "Data Store", "Functions",
            "File Store", "Cache", "Search",
            "Notifications", "Cron", "Hosting",
          ].map((svc) => (
            <span
              key={svc}
              className="text-xs px-3 py-1 rounded-full
                bg-slate-800/60 border border-slate-700/50
                text-slate-400 font-medium"
            >
              {svc}
            </span>
          ))}
        </motion.div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} PulseOS. Built with ♥ for the Zoho Catalyst Campus Program.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://catalyst.zoho.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-500 hover:text-primary-400 transition-colors duration-200 font-medium"
            >
              Powered by Zoho Catalyst
            </a>
            {/* Scroll to top */}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-8 h-8 rounded-lg flex items-center justify-center
                text-slate-400 hover:text-white
                bg-slate-800/60 hover:bg-primary-600
                border border-slate-700/50 hover:border-primary-500
                transition-all duration-200"
            >
              <RiArrowUpLine className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
