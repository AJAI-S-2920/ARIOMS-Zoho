import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PATHS } from "../../routes/paths";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md"
      >
        <div className="text-8xl font-black text-primary-500 mb-4 leading-none">404</div>
        <h1 className="text-2xl font-bold text-white mb-3">Page not found</h1>
        <p className="text-slate-400 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to={PATHS.LANDING}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-500
            text-white font-medium rounded-xl transition-colors duration-200"
        >
          Go back home
        </Link>
      </motion.div>
    </div>
  );
}
