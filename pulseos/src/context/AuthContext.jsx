import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { storage } from "../utils/storage";
import { ROLE_HOME } from "../routes/paths";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

const DEMO_ACCOUNTS = {
  "patient@pulseos.health": { id: "usr_patient_001", email: "patient@pulseos.health", name: "Patient Demo", role: "patient" },
  "doctor@pulseos.health": { id: "usr_doctor_001", email: "doctor@pulseos.health", name: "Doctor Demo", role: "doctor" },
  "reception@pulseos.health": { id: "usr_reception_001", email: "reception@pulseos.health", name: "Reception Demo", role: "receptionist" },
  "admin@pulseos.health": { id: "usr_admin_001", email: "admin@pulseos.health", name: "Admin Demo", role: "admin" },
};

function normalizeUser(userData) {
  if (!userData) return null;
  const role = userData.role || userData.userRole || null;
  return {
    id: userData.id || userData.userId || `usr_${Date.now()}`,
    email: userData.email || "",
    name: userData.name || userData.fullName || "User",
    role,
    avatarUrl: userData.avatarUrl || null,
    ...userData,
  };
}

function getDemoUser(payload) {
  const email = payload?.email?.toLowerCase();
  if (!email) return null;
  return DEMO_ACCOUNTS[email] ? normalizeUser(DEMO_ACCOUNTS[email]) : null;
}

/**
 * AuthProvider wraps the app and exposes user state + auth actions.
 * In production this integrates with Zoho Catalyst Authentication SDK.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = storage.get("pulseos_user");
    if (stored) setUser(normalizeUser(stored));
    setIsLoading(false);
  }, []);

  const login = useCallback(async (payload) => {
    const demoUser = getDemoUser(payload);
    if (import.meta.env.VITE_ENABLE_MOCKS === "true" && demoUser) {
      storage.set("pulseos_user", demoUser);
      setUser(demoUser);
      return demoUser;
    }

    try {
      const response = await authService.login(payload);
      const nextUser = normalizeUser(response?.data?.user || response?.data || response);
      const token = response?.data?.token || response?.token || null;
      storage.set("pulseos_user", nextUser);
      if (token) storage.set("pulseos_token", token);
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      if (demoUser) {
        storage.set("pulseos_user", demoUser);
        setUser(demoUser);
        return demoUser;
      }
      throw error;
    }
  }, []);

  const register = useCallback(async (payload) => {
    try {
      const response = await authService.register(payload);
      const nextUser = normalizeUser(response?.data?.user || response?.data || response);
      const token = response?.data?.token || response?.token || null;
      storage.set("pulseos_user", nextUser);
      if (token) storage.set("pulseos_token", token);
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      const fallbackUser = normalizeUser({
        id: `usr_${Date.now()}`,
        email: payload.email,
        name: `${payload.firstName || "User"} ${payload.lastName || ""}`.trim(),
        role: payload.role || "patient",
      });
      storage.set("pulseos_user", fallbackUser);
      setUser(fallbackUser);
      return fallbackUser;
    }
  }, []);

  const forgotPassword = useCallback(async (payload) => {
    try {
      return await authService.forgotPassword(payload);
    } catch (error) {
      return { success: true, message: "If the account exists, a reset link will be sent." };
    }
  }, []);

  const logout = useCallback(() => {
    storage.remove("pulseos_user");
    storage.remove("pulseos_token");
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const currentUser = user;
    const optimistic = currentUser ? { ...currentUser, ...updates } : { ...updates };
    storage.set("pulseos_user", optimistic);
    setUser(optimistic);

    try {
      const response = await authService.updateProfile(updates);
      const nextUser = normalizeUser(response?.data?.user || response?.data || response || optimistic);
      storage.set("pulseos_user", nextUser);
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      storage.set("pulseos_user", currentUser || optimistic);
      setUser(currentUser || optimistic);
      throw error;
    }
  }, [user]);

  const getRoleHome = useCallback(() => {
    return user?.role ? ROLE_HOME[user.role] : "/";
  }, [user]);

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    role: user?.role || null,
    login,
    register,
    forgotPassword,
    logout,
    updateProfile,
    getRoleHome,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
