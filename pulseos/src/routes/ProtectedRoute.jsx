import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PATHS } from "./paths";

/**
 * Wraps any route that requires authentication and an optional role check.
 * Redirects to /login if not authenticated, preserving the intended destination.
 * Redirects to the landing page if the role does not match.
 *
 * @param {React.ReactNode} children – the protected page component
 * @param {string[]}        roles    – allowed roles; empty array = any authenticated user
 */
export default function ProtectedRoute({ children, roles = [] }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <span className="text-primary-400 text-sm animate-pulse">
          Authenticating…
        </span>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={PATHS.LOGIN} state={{ from: location }} replace />;
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to={PATHS.LANDING} replace />;
  }

  return children;
}
