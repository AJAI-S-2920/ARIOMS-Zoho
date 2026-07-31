/**
 * General-purpose helpers used across the application.
 */

/**
 * Deep clone a plain object (no circular refs).
 */
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Debounce: delay fn execution until after `wait` ms of inactivity.
 */
export function debounce(fn, wait = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

/**
 * Throttle: invoke fn at most once every `limit` ms.
 */
export function throttle(fn, limit = 300) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

/**
 * Generate a CUID-lite unique ID (no external dependency needed).
 */
export function generateId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Safely access a nested object path: get(obj, "a.b.c", fallback).
 */
export function get(obj, path, fallback = undefined) {
  const keys = path.split(".");
  let result = obj;
  for (const key of keys) {
    if (result == null) return fallback;
    result = result[key];
  }
  return result === undefined ? fallback : result;
}

/**
 * Group an array of objects by a key.
 * groupBy([{dept:"A",...}, {dept:"B",...}], "dept") → { A:[...], B:[...] }
 */
export function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const k = typeof key === "function" ? key(item) : item[key];
    (acc[k] = acc[k] || []).push(item);
    return acc;
  }, {});
}

/**
 * Sort an array of objects by a key (ascending default).
 */
export function sortBy(arr, key, direction = "asc") {
  return [...arr].sort((a, b) => {
    const aVal = typeof key === "function" ? key(a) : a[key];
    const bVal = typeof key === "function" ? key(b) : b[key];
    if (aVal < bVal) return direction === "asc" ? -1 : 1;
    if (aVal > bVal) return direction === "asc" ? 1 : -1;
    return 0;
  });
}

/**
 * Paginate an array.
 */
export function paginate(arr, page = 1, limit = 10) {
  const start = (page - 1) * limit;
  return {
    data:       arr.slice(start, start + limit),
    total:      arr.length,
    page,
    limit,
    totalPages: Math.ceil(arr.length / limit),
  };
}

/**
 * Build a query string from an object.
 * { page: 1, limit: 10 } → "?page=1&limit=10"
 */
export function buildQueryString(params) {
  const qs = Object.entries(params)
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");
  return qs ? `?${qs}` : "";
}

/**
 * Sleep for `ms` milliseconds (useful in async flows).
 */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Check if a value is an empty object/array/string.
 */
export function isEmpty(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
}

/**
 * Remove duplicate objects from an array by a key.
 */
export function uniqueBy(arr, key) {
  const seen = new Set();
  return arr.filter((item) => {
    const k = typeof key === "function" ? key(item) : item[key];
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
