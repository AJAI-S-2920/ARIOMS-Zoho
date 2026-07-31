import { useState, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiHeartPulseLine, RiMenuLine, RiCloseLine,
  RiNotification3Line, RiSearchLine, RiSunLine, RiMoonLine,
  RiLogoutBoxLine, RiUserLine, RiSettings3Line,
} from "react-icons/ri";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { PATHS } from "../../routes/paths";
import { getInitials } from "../../utils/formatters";

export default function DashboardLayout({ children, navItems, role }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    logout();
    navigate(PATHS.LOGIN, { replace: true });
  }, [logout, navigate]);

  const roleColors = {
    patient:      "from-primary-500 to-primary-600",
    doctor:       "from-violet-500 to-violet-600",
    receptionist: "from-amber-500 to-amber-600",
    admin:        "from-success-500 to-success-600",
  };
  const gradientClass = roleColors[role] || "from-primary-500 to-primary-600";

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className={`flex items-center gap-3 px-5 h-16 border-b border-slate-200 dark:border-slate-700/60 shrink-0`}>
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${gradientClass} flex items-center justify-center shrink-0`}>
          <RiHeartPulseLine className="text-white text-base" />
        </div>
        <AnimatePresence>
          {(sidebarOpen || mobileSidebar) && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="text-base font-black text-slate-900 dark:text-white whitespace-nowrap overflow-hidden"
            >
              Pulse<span className="text-primary-500">OS</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1" aria-label="Dashboard navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileSidebar(false)}
              title={!sidebarOpen ? item.label : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-200 group relative
                ${isActive
                  ? `bg-gradient-to-r ${gradientClass} text-white shadow-md`
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                }`}
            >
              <Icon className="text-lg shrink-0" />
              <AnimatePresence>
                {(sidebarOpen || mobileSidebar) && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="whitespace-nowrap overflow-hidden"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {item.badge && (sidebarOpen || mobileSidebar) && (
                <span className={`ml-auto text-xs font-bold px-1.5 py-0.5 rounded-full
                  ${isActive ? "bg-white/20 text-white" : "bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400"}`}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User profile at bottom */}
      <div className="border-t border-slate-200 dark:border-slate-700/60 p-3 shrink-0">
        <Link
          to={`/${role}/profile`}
          className="flex items-center gap-3 px-2 py-2 rounded-xl
            hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
        >
          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradientClass}
            flex items-center justify-center text-white text-xs font-bold shrink-0`}>
            {getInitials(user?.name || "User")}
          </div>
          <AnimatePresence>
            {(sidebarOpen || mobileSidebar) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0 overflow-hidden"
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">{user?.name}</div>
                <div className="text-xs text-slate-400 truncate capitalize">{user?.role}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">

      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 240 : 68 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden lg:flex flex-col bg-white dark:bg-slate-900
          border-r border-slate-200 dark:border-slate-700/60 shrink-0 overflow-hidden"
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile Sidebar overlay */}
      <AnimatePresence>
        {mobileSidebar && (
          <>
            <motion.div key="mob-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileSidebar(false)} />
            <motion.aside key="mob-sidebar"
              initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-60
                bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* Topbar */}
        <header className="flex items-center justify-between h-16 px-4 sm:px-6
          bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700/60 shrink-0 z-30">
          <div className="flex items-center gap-3">
            {/* Desktop collapse toggle */}
            <button onClick={() => setSidebarOpen((v) => !v)} aria-label="Toggle sidebar"
              className="hidden lg:flex p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <RiMenuLine className="text-lg" />
            </button>
            {/* Mobile open */}
            <button onClick={() => setMobileSidebar(true)} aria-label="Open menu"
              className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <RiMenuLine className="text-lg" />
            </button>

            {/* Search bar */}
            <Link to={PATHS.SEARCH}
              className="hidden sm:flex items-center gap-2 px-3 py-2 w-56 xl:w-72
                rounded-xl bg-slate-100 dark:bg-slate-800
                text-slate-400 text-sm hover:ring-2 hover:ring-primary-400/40 transition-all">
              <RiSearchLine />
              <span>Search anything…</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {/* Theme */}
            <button onClick={toggleTheme} aria-label="Toggle theme"
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              {isDark ? <RiSunLine className="text-lg" /> : <RiMoonLine className="text-lg" />}
            </button>

            {/* Notifications */}
            <Link to={PATHS.NOTIFICATIONS}
              className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <RiNotification3Line className="text-lg" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
            </Link>

            {/* Profile dropdown (simplified) */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700 ml-1">
              <Link to={`/${role}/profile`}
                className="flex items-center gap-2 px-2 py-1.5 rounded-xl
                  hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${gradientClass}
                  flex items-center justify-center text-white text-xs font-bold`}>
                  {getInitials(user?.name || "U")}
                </div>
                <span className="hidden sm:block text-sm font-medium text-slate-700 dark:text-slate-200 max-w-[100px] truncate">
                  {user?.name?.split(" ")[0]}
                </span>
              </Link>
              <button onClick={handleLogout} aria-label="Log out"
                className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                <RiLogoutBoxLine className="text-base" />
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
