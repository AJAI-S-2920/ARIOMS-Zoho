/**
 * Safe localStorage wrapper.
 * Handles JSON serialization and SSR-safe access.
 */

import { LOCAL_STORAGE_KEYS } from "../config/constants";

function isStorageAvailable() {
  try {
    const key = "__pulseos_test__";
    localStorage.setItem(key, "1");
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export const storage = {
  get(key, fallback = null) {
    if (!isStorageAvailable()) return fallback;
    try {
      const item = localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    if (!isStorageAvailable()) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("[PulseOS] localStorage.set failed:", e);
    }
  },

  remove(key) {
    if (!isStorageAvailable()) return;
    localStorage.removeItem(key);
  },

  clear() {
    if (!isStorageAvailable()) return;
    localStorage.clear();
  },
};

// Theme helpers
export const getStoredTheme = () =>
  storage.get(LOCAL_STORAGE_KEYS.THEME, "light");

export const setStoredTheme = (theme) =>
  storage.set(LOCAL_STORAGE_KEYS.THEME, theme);

export const getSidebarState = () =>
  storage.get(LOCAL_STORAGE_KEYS.SIDEBAR_STATE, true);

export const setSidebarState = (isOpen) =>
  storage.set(LOCAL_STORAGE_KEYS.SIDEBAR_STATE, isOpen);
