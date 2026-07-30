import { Link } from 'react-router-dom';
import { FaHeartbeat, FaShieldAlt } from 'react-icons/fa';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-glow">
            <FaHeartbeat className="text-xl" />
          </span>
          <span>PulseOS</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
          <a href="#platform" className="transition hover:text-white">Platform</a>
          <a href="#impact" className="transition hover:text-white">Impact</a>
          <a href="#about" className="transition hover:text-white">About</a>
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
        >
          <FaShieldAlt />
          Request Demo
        </a>
      </div>
    </header>
  );
};

export default Navbar;
