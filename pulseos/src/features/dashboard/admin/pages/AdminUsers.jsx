import { useState } from "react";
import { motion } from "framer-motion";
import {
  RiUserAddLine, RiSearchLine, RiFilterLine,
  RiEditLine, RiDeleteBinLine, RiShieldCheckLine,
  RiUserHeartLine, RiStethoscopeLine, RiTeamLine,
  RiMoreLine, RiCheckboxCircleLine, RiCloseCircleLine,
} from "react-icons/ri";
import DashboardLayout from "../../../../components/layout/DashboardLayout";
import { PATHS } from "../../../../routes/paths";
import { formatDate, getInitials } from "../../../../utils/formatters";
import {
  RiHeartPulseLine, RiBarChartBoxLine, RiSettings3Line,
} from "react-icons/ri";

const NAV_ITEMS = [
  { path: PATHS.ADMIN_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine  },
  { path: PATHS.ADMIN_USERS,     label: "Users",     icon: RiTeamLine, badge: "3" },
  { path: PATHS.ADMIN_ANALYTICS, label: "Analytics", icon: RiBarChartBoxLine },
  { path: PATHS.ADMIN_SETTINGS,  label: "Settings",  icon: RiSettings3Line  },
  { path: "/admin/profile",      label: "Profile",   icon: RiShieldCheckLine },
];

const INITIAL_USERS = [
  { id: 1,  name: "Dr. Ananya Sharma",   email: "ananya.sharma@pulseos.health",   role: "doctor",       dept: "Cardiology",      joined: "2025-01-15", status: "active",   lastLogin: "2026-07-30" },
  { id: 2,  name: "Dr. Rajan Mehta",     email: "rajan.mehta@pulseos.health",     role: "doctor",       dept: "Dermatology",     joined: "2025-02-20", status: "active",   lastLogin: "2026-07-29" },
  { id: 3,  name: "Dr. Kavya Iyer",      email: "kavya.iyer@pulseos.health",      role: "doctor",       dept: "Neurology",       joined: "2025-03-10", status: "active",   lastLogin: "2026-07-28" },
  { id: 4,  name: "Priya Receptionist",  email: "priya.r@pulseos.health",         role: "receptionist", dept: "Front Desk",      joined: "2025-04-05", status: "active",   lastLogin: "2026-07-30" },
  { id: 5,  name: "Suresh Receptionist", email: "suresh.r@pulseos.health",        role: "receptionist", dept: "Front Desk",      joined: "2025-04-08", status: "inactive", lastLogin: "2026-06-15" },
  { id: 6,  name: "Arjun Patel",         email: "arjun.patel@gmail.com",          role: "patient",      dept: "General",         joined: "2025-05-01", status: "active",   lastLogin: "2026-07-25" },
  { id: 7,  name: "Meera Krishnan",      email: "meera.k@gmail.com",              role: "patient",      dept: "Dermatology",     joined: "2025-05-12", status: "active",   lastLogin: "2026-07-20" },
  { id: 8,  name: "Suresh Babu",         email: "suresh.babu@gmail.com",          role: "patient",      dept: "Cardiology",      joined: "2025-06-03", status: "active",   lastLogin: "2026-07-18" },
  { id: 9,  name: "Admin User",          email: "admin@pulseos.health",           role: "admin",        dept: "Administration",  joined: "2025-01-01", status: "active",   lastLogin: "2026-07-30" },
  { id: 10, name: "Dr. Suresh Pillai",   email: "suresh.pillai@pulseos.health",   role: "doctor",       dept: "Orthopedics",     joined: "2025-07-01", status: "pending",  lastLogin: "—"          },
];

const ROLE_STYLE = {
  admin:        { cls: "bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400",    icon: RiShieldCheckLine  },
  doctor:       { cls: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",       icon: RiStethoscopeLine  },
  receptionist: { cls: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",           icon: RiTeamLine         },
  patient:      { cls: "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400",   icon: RiUserHeartLine    },
};

const STATUS_STYLE = {
  active:   { cls: "bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400", dot: "bg-success-500" },
  inactive: { cls: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",            dot: "bg-slate-400"   },
  pending:  { cls: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",         dot: "bg-amber-500"   },
};

const AVATAR_COLORS = [
  "from-primary-500 to-primary-600",
  "from-violet-500 to-violet-600",
  "from-success-500 to-success-600",
  "from-amber-500 to-amber-600",
  "from-pink-500 to-pink-600",
  "from-cyan-500 to-cyan-600",
];

export default function AdminUsers() {
  const [users,      setUsers]     = useState(INITIAL_USERS);
  const [search,     setSearch]    = useState("");
  const [roleFilter, setRoleFilter]= useState("all");
  const [selected,   setSelected]  = useState(new Set());
  const [showAdd,    setShowAdd]   = useState(false);

  const filtered = users.filter((u) => {
    const matchRole   = roleFilter === "all" || u.role === roleFilter;
    const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  function toggleSelect(id) {
    setSelected((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }

  function toggleAll() {
    setSelected((s) => s.size === filtered.length ? new Set() : new Set(filtered.map((u) => u.id)));
  }

  function deleteUser(id) {
    setUsers((u) => u.filter((x) => x.id !== id));
    setSelected((s) => { const n = new Set(s); n.delete(id); return n; });
  }

  function toggleStatus(id) {
    setUsers((prev) => prev.map((u) => u.id === id
      ? { ...u, status: u.status === "active" ? "inactive" : "active" }
      : u
    ));
  }

  const counts = { all: users.length, ...Object.fromEntries(["admin","doctor","receptionist","patient"].map((r) => [r, users.filter((u) => u.role === r).length])) };

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="admin">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">User Management</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{users.length} total users across all roles</p>
          </div>
          <button onClick={() => setShowAdd(true)}
            className="btn-primary self-start" style={{ background: "linear-gradient(135deg,#16a34a,#15803d)" }}>
            <RiUserAddLine /> Add User
          </button>
        </motion.div>

        {/* Role filter tabs */}
        <div className="flex flex-wrap gap-2">
          {[["all","All Users"],["doctor","Doctors"],["receptionist","Receptionists"],["patient","Patients"],["admin","Admins"]].map(([val, label]) => (
            <button key={val} onClick={() => setRoleFilter(val)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200
                ${roleFilter === val
                  ? "bg-success-600 text-white shadow-md"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-success-300"
                }`}>
              {label}
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full font-bold
                ${roleFilter === val ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"}`}>
                {counts[val] || 0}
              </span>
            </button>
          ))}
        </div>

        {/* Search + bulk actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email…"
              className="input-field pl-10 w-full" />
          </div>
          {selected.size > 0 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2">
              <span className="text-sm text-slate-500">{selected.size} selected</span>
              <button className="px-4 py-2 text-sm font-medium rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 border border-red-200 dark:border-red-800 hover:bg-red-100 transition-colors">
                Delete Selected
              </button>
            </motion.div>
          )}
        </div>

        {/* Users table */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">

          {/* Table header */}
          <div className="flex items-center gap-4 px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40">
            <input type="checkbox" checked={selected.size === filtered.length && filtered.length > 0}
              onChange={toggleAll}
              className="w-4 h-4 rounded accent-success-600 cursor-pointer" />
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex-1">User</span>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-28 hidden md:block">Role</span>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-24 hidden lg:block">Status</span>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-28 hidden xl:block">Last Login</span>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-28 hidden xl:block">Joined</span>
            <span className="w-20 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                <RiUserHeartLine className="text-4xl mb-3 opacity-30" />
                <p className="text-sm">No users match your filter.</p>
              </div>
            )}
            {filtered.map((user, i) => {
              const rs  = ROLE_STYLE[user.role];
              const ss  = STATUS_STYLE[user.status];
              const RoleIcon = rs.icon;
              const grad = AVATAR_COLORS[user.id % AVATAR_COLORS.length];
              return (
                <motion.div key={user.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                  <input type="checkbox" checked={selected.has(user.id)} onChange={() => toggleSelect(user.id)}
                    className="w-4 h-4 rounded accent-success-600 cursor-pointer shrink-0" />

                  {/* Avatar + info */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                      {getInitials(user.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">{user.name}</div>
                      <div className="text-xs text-slate-400 truncate">{user.email}</div>
                    </div>
                  </div>

                  {/* Role */}
                  <div className="w-28 hidden md:flex items-center gap-1.5 shrink-0">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full capitalize ${rs.cls}`}>
                      <RoleIcon className="text-xs" />{user.role}
                    </span>
                  </div>

                  {/* Status */}
                  <div className="w-24 hidden lg:flex items-center gap-1.5 shrink-0">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full capitalize ${ss.cls}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${ss.dot}`} />{user.status}
                    </span>
                  </div>

                  {/* Last login */}
                  <div className="w-28 hidden xl:block text-xs text-slate-400 shrink-0">
                    {user.lastLogin}
                  </div>

                  {/* Joined */}
                  <div className="w-28 hidden xl:block text-xs text-slate-400 shrink-0">
                    {formatDate(user.joined)}
                  </div>

                  {/* Actions */}
                  <div className="w-20 flex items-center justify-end gap-1 shrink-0">
                    <button onClick={() => toggleStatus(user.id)} title={user.status === "active" ? "Deactivate" : "Activate"}
                      className={`p-1.5 rounded-lg transition-colors
                        ${user.status === "active"
                          ? "text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                          : "text-slate-400 hover:text-success-500 hover:bg-success-50 dark:hover:bg-success-950/30"
                        }`}>
                      {user.status === "active" ? <RiCloseCircleLine className="text-base" /> : <RiCheckboxCircleLine className="text-base" />}
                    </button>
                    <button title="Edit user"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950/30 transition-colors">
                      <RiEditLine className="text-base" />
                    </button>
                    <button onClick={() => deleteUser(user.id)} title="Delete user"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                      <RiDeleteBinLine className="text-base" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30">
            <span className="text-xs text-slate-400">Showing {filtered.length} of {users.length} users</span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:border-slate-300 transition-colors disabled:opacity-40" disabled>← Prev</button>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 px-2">1 / 1</span>
              <button className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:border-slate-300 transition-colors disabled:opacity-40" disabled>Next →</button>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
