import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { RiHeartPulseLine } from "react-icons/ri";
import { PATHS } from "../../../routes/paths";
import { useTheme } from "../../../context/ThemeContext";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";

const NAV_LINKS = [
  { label: "Features",   href: "#features"    },
  { label: "About",      href: "#about"       },
  { label: "Services",   href: "#services"    },
  { label: "Stats",      href: "#statistics"  },
  { label: "Reviews",    href: "#testimonials" },
  { label: "FAQ",        href: "#faq"         },
  { label: "Contact",    href: "#contact"     },
];

function scrollToSection(href) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const [isScrolled,    setIsScrolled]    = useState(false);
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { isDark, toggleTheme } = useTheme();

  // Sticky scroll detection
  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 20);

    // Highlight active section based on scroll position
    const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && window.scrollY >= el.offsetTop - 120) {
        setActiveSection(sections[i]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300
          ${isScrolled
            ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-card border-b border-slate-200/60 dark:border-slate-700/60"
            : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">

            {/* ── Brand ── */}
            <Link
              to={PATHS.LANDING}
              className="flex items-center gap-2.5 group"
              aria-label="PulseOS Home"
            >
              <div className="relative flex items-center justify-center w-9 h-9 rounded-xl
                bg-gradient-to-br from-primary-500 to-success-500 shadow-glow-primary
                group-hover:shadow-glow-success transition-shadow duration-300"
              >
                <RiHeartPulseLine className="text-white text-lg" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                  Pulse<span className="text-primary-500">OS</span>
                </span>
                <span className="text-2xs text-slate-400 dark:text-slate-500 font-medium tracking-wider uppercase hidden sm:block">
                  Healthcare OS
                </span>
              </div>
            </Link>

            {/* ── Desktop nav ── */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map((link) => {
                const sectionId = link.href.replace("#", "");
                const isActive  = activeSection === sectionId;
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200
                      ${isActive
                        ? "text-primary-600 dark:text-primary-400"
                        : "text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950/40"
                      }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 inset-x-4 h-0.5 bg-primary-500 rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* ── CTA + Theme ── */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Dark mode toggle */}
              <button
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400
                  hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200"
              >
                {isDark
                  ? <HiOutlineSun className="text-lg" />
                  : <HiOutlineMoon className="text-lg" />
                }
              </button>

              <Link
                to={PATHS.LOGIN}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300
                  hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
              >
                Sign In
              </Link>
              <Link
                to={PATHS.REGISTER}
                className="px-5 py-2.5 text-sm font-semibold text-white rounded-xl
                  bg-gradient-to-r from-primary-600 to-primary-500
                  hover:from-primary-500 hover:to-primary-400
                  shadow-md hover:shadow-glow-primary
                  transition-all duration-200 active:scale-95"
              >
                Get Started
              </Link>
            </div>

            {/* ── Mobile: theme + hamburger ── */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400
                  hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {isDark ? <HiOutlineSun /> : <HiOutlineMoon />}
              </button>
              <button
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300
                  hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {mobileOpen ? <HiX className="text-xl" /> : <HiOutlineMenuAlt3 className="text-xl" />}
              </button>
            </div>

          </div>
        </div>
      </motion.header>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72
                bg-white dark:bg-slate-900
                border-l border-slate-200 dark:border-slate-700
                flex flex-col shadow-2xl lg:hidden"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-success-500 flex items-center justify-center">
                    <RiHeartPulseLine className="text-white text-sm" />
                  </div>
                  <span className="font-black text-slate-900 dark:text-white">
                    Pulse<span className="text-primary-500">OS</span>
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200
                    hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <HiX className="text-lg" />
                </button>
              </div>

              {/* Drawer links */}
              <nav className="flex flex-col gap-1 p-4 flex-1 overflow-y-auto">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    onClick={() => { scrollToSection(link.href); setMobileOpen(false); }}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium
                      text-slate-700 dark:text-slate-300
                      hover:text-primary-600 dark:hover:text-primary-400
                      hover:bg-primary-50 dark:hover:bg-primary-950/30
                      rounded-xl transition-colors duration-200 text-left w-full"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>

              {/* Drawer CTA */}
              <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex flex-col gap-3">
                <Link
                  to={PATHS.LOGIN}
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3 text-center text-sm font-medium
                    text-slate-700 dark:text-slate-300
                    border border-slate-300 dark:border-slate-600
                    rounded-xl hover:border-primary-400 hover:text-primary-600
                    dark:hover:border-primary-500 dark:hover:text-primary-400
                    transition-colors duration-200"
                >
                  Sign In
                </Link>
                <Link
                  to={PATHS.REGISTER}
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3 text-center text-sm font-semibold text-white
                    bg-gradient-to-r from-primary-600 to-primary-500
                    hover:from-primary-500 hover:to-primary-400
                    rounded-xl shadow-md transition-all duration-200"
                >
                  Get Started Free
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
