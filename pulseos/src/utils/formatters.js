/**
 * Pure formatting utilities.
 * No side effects — safe to use in any layer.
 */

/**
 * Format an ISO date string to a human-readable form.
 * @param {string|Date} date
 * @param {object}      options – Intl.DateTimeFormat options
 * @returns {string}
 */
export function formatDate(date, options = {}) {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return "Invalid date";
  return new Intl.DateTimeFormat("en-IN", {
    day:   "2-digit",
    month: "short",
    year:  "numeric",
    ...options,
  }).format(d);
}

/**
 * Format a date+time together.
 */
export function formatDateTime(date) {
  return formatDate(date, {
    day:    "2-digit",
    month:  "short",
    year:   "numeric",
    hour:   "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

/**
 * Format time only (e.g. "02:30 PM").
 */
export function formatTime(date) {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-IN", {
    hour:   "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(d);
}

/**
 * Relative time (e.g. "3 hours ago").
 */
export function timeAgo(date) {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  const diff = (Date.now() - d.getTime()) / 1000;

  if (diff < 60)         return "just now";
  if (diff < 3600)       return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400)      return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000)    return `${Math.floor(diff / 86400)}d ago`;
  return formatDate(d);
}

/**
 * Format a number as currency (INR default).
 */
export function formatCurrency(amount, currency = "INR") {
  if (amount === null || amount === undefined) return "—";
  return new Intl.NumberFormat("en-IN", {
    style:    "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Compact large numbers: 1200 → "1.2K", 1500000 → "1.5M".
 */
export function formatCompactNumber(num) {
  if (num === null || num === undefined) return "—";
  return new Intl.NumberFormat("en", { notation: "compact", compactDisplay: "short" }).format(num);
}

/**
 * Capitalize first letter of each word.
 */
export function toTitleCase(str) {
  if (!str) return "";
  return str.replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Truncate a string with ellipsis.
 */
export function truncate(str, maxLength = 60) {
  if (!str) return "";
  return str.length > maxLength ? `${str.slice(0, maxLength)}…` : str;
}

/**
 * Build full name from parts.
 */
export function fullName(firstName, lastName, prefix = "") {
  const parts = [prefix, firstName, lastName].filter(Boolean);
  return toTitleCase(parts.join(" "));
}

/**
 * Get initials from a name (max 2 chars).
 */
export function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

/**
 * Format file size in human-readable form.
 */
export function formatFileSize(bytes) {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${units[i]}`;
}

/**
 * Format age from a date of birth string.
 */
export function formatAge(dob) {
  if (!dob) return "—";
  const birth = new Date(dob);
  const now   = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
  return `${age} yrs`;
}
