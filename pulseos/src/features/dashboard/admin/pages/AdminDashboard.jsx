import { motion } from "framer-motion";
import {
  RiUserHeartLine, RiCalendarCheckLine, RiBarChartBoxLine,
  RiSettings3Line, RiTeamLine, RiHeartPulseLine,
  RiArrowRightLine, RiShieldCheckLine, RiDatabase2Line,
  RiServerLine, RiAlertLine, RiCheckboxCircleLine,
} from "react-icons/ri";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, LineElement, PointElement, ArcElement,
  Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import DashboardLayout from "../../../../components/layout/DashboardLayout";
import StatCard from "../../../../components/ui/StatCard";
import { PATHS } from "../../../../routes/paths";
import { Link } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import { formatDate } from "../../../../utils/formatters";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const NAV_ITEMS = [
  { path: PATHS.ADMIN_DASHBOARD, label: "Dashboard",  icon: RiHeartPulseLine   },
  { path: PATHS.ADMIN_USERS,     label: "Users",      icon: RiTeamLine,   badge: "3" },
  { path: PATHS.ADMIN_ANALYTICS, label: "Analytics",  icon: RiBarChartBoxLine  },
  { path: PATHS.ADMIN_SETTINGS,  label: "Settings",   icon: RiSettings3Line    },
  { path: "/admin/profile",      label: "Profile",    icon: RiShieldCheckLine  },
];

const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const appointmentsChartData = {
  labels: WEEK_LABELS,
  datasets: [
    {
      label: "Appointments",
      data: [22, 35, 28, 42, 38, 18, 12],
      backgroundColor: "rgba(59,130,246,0.15)",
      borderColor: "#3b82f6",
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: "#3b82f6",
      pointRadius: 4,
    },
  ],
};

const revenueChartData = {
  labels: WEEK_LABELS,
  datasets: [
    {
      label: "Revenue (₹K)",
      data: [48, 72, 55, 89, 76, 34, 22],
      backgroundColor: "rgba(34,197,94,0.8)",
      borderRadius: 8,
      borderSkipped: false,
    },
  ],
};

const deptChartData = {
  labels: ["General", "Cardiology", "Ortho", "Pediatrics", "Dermatology", "Other"],
  datasets: [{
    data: [32, 18, 14, 12, 10, 14],
    backgroundColor: ["#3b82f6","#7c3aed","#f59e0b","#22c55e","#ec4899","#64748b"],
    borderWidth: 0,
    hoverOffset: 8,
  }],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: "#1e293b", titleColor: "#fff", bodyColor: "#94a3b8", cornerRadius: 8 } },
  scales: { x: { grid: { display: false }, ticks: { color: "#64748b", font: { size: 11 } } }, y: { grid: { color: "rgba(100,116,139,0.1)" }, ticks: { color: "#64748b", font: { size: 11 } } } },
};

const AUDIT_LOG = [
  { id: 1, action: "User role updated",       user: "Admin",      time: "10 min ago",  type: "info"    },
  { id: 2, action: "New doctor registered",   user: "Dr. Iyer",   time: "32 min ago",  type: "success" },
  { id: 3, action: "Report export triggered", user: "Admin",      time: "1h ago",      type: "info"    },
  { id: 4, action: "Failed login attempt",    user: "Unknown",    time: "2h ago",      type: "warning" },
  { id: 5, action: "Backup completed",        user: "System",     time: "3h ago",      type: "success" },
];

const CATALYST_SERVICES = [
  { name: "Data Store",    status: "operational", latency: "4ms"  },
  { name: "Functions",     status: "operational", latency: "32ms" },
  { name: "File Store",    status: "operational", latency: "18ms" },
  { name: "Cache",         status: "operational", latency: "1ms"  },
  { name: "Search",        status: "operational", latency: "12ms" },
  { name: "Notifications", status: "operational", latency: "—"    },
];

const LOG_TYPE = {
  success: { cls: "text-success-500", dot: "bg-success-500" },
  info:    { cls: "text-primary-500", dot: "bg-primary-500" },
  warning: { cls: "text-amber-500",   dot: "bg-amber-500"   },
  error:   { cls: "text-red-500",     dot: "bg-red-500"     },
};

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="admin">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                Admin Console ⚙️
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
                {formatDate(new Date())} · All systems operational
              </p>
            </div>
            <div className="flex gap-3">
              <Link to={PATHS.ADMIN_ANALYTICS} className="btn-secondary text-sm self-start">
                <RiBarChartBoxLine /> Analytics
              </Link>
              <Link to={PATHS.ADMIN_USERS}
                className="btn-primary text-sm self-start"
                style={{ background: "linear-gradient(135deg,#16a34a,#15803d)" }}>
                <RiTeamLine /> Manage Users
              </Link>
            </div>
          </div>
        </motion.div>

        {/* KPI Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={RiUserHeartLine}     label="Total Patients"     value="1,842" change={6}   color="primary" index={0} />
          <StatCard icon={RiTeamLine}          label="Active Staff"       value="64"    change={2}   color="success" index={1} />
          <StatCard icon={RiCalendarCheckLine} label="Today's Bookings"   value="148"   change={11}  color="violet"  index={2} />
          <StatCard icon={RiBarChartBoxLine}   label="Revenue This Week"  value="₹4.8L" change={9}   changeLabel="vs last week" color="amber" index={3} />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Appointments line chart */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-5
            border border-slate-100 dark:border-slate-800 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-slate-900 dark:text-white text-sm">Appointments This Week</h2>
                <p className="text-xs text-slate-400 mt-0.5">Daily appointment volume</p>
              </div>
              <span className="badge badge-primary">Live</span>
            </div>
            <div className="h-52">
              <Line data={appointmentsChartData} options={chartOptions} />
            </div>
          </div>

          {/* Department doughnut */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5
            border border-slate-100 dark:border-slate-800 shadow-card">
            <h2 className="font-bold text-slate-900 dark:text-white text-sm mb-1">By Department</h2>
            <p className="text-xs text-slate-400 mb-4">Appointment distribution</p>
            <div className="h-40 flex items-center justify-center">
              <Doughnut data={deptChartData}
                options={{ ...chartOptions, cutout: "70%", scales: undefined, plugins: { ...chartOptions.plugins, legend: { display: false } } }} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {deptChartData.labels.map((label, i) => (
                <div key={label} className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: deptChartData.datasets[0].backgroundColor[i] }} />
                  {label}: <span className="font-semibold text-slate-700 dark:text-slate-200">{deptChartData.datasets[0].data[i]}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue bar chart */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5
          border border-slate-100 dark:border-slate-800 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-slate-900 dark:text-white text-sm">Weekly Revenue (₹ thousands)</h2>
              <p className="text-xs text-slate-400 mt-0.5">Consultation fees collected</p>
            </div>
            <Link to={PATHS.ADMIN_ANALYTICS}
              className="text-xs font-medium text-success-600 dark:text-success-400 hover:underline flex items-center gap-1">
              Full analytics <RiArrowRightLine />
            </Link>
          </div>
          <div className="h-48">
            <Bar data={revenueChartData} options={{ ...chartOptions, scales: { ...chartOptions.scales, y: { ...chartOptions.scales.y, ticks: { ...chartOptions.scales.y.ticks, callback: (v) => `₹${v}K` } } } }} />
          </div>
        </div>

        {/* Bottom grid: audit log + catalyst health */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Audit Log */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl
            border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-bold text-slate-900 dark:text-white text-sm">Recent Audit Log</h2>
              <span className="badge badge-primary">Security</span>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-800">
              {AUDIT_LOG.map((log, i) => {
                const t = LOG_TYPE[log.type];
                return (
                  <motion.div key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <span className={`w-2 h-2 rounded-full ${t.dot} shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-white">{log.action}</div>
                      <div className="text-xs text-slate-400">by {log.user}</div>
                    </div>
                    <span className="text-xs text-slate-400 shrink-0">{log.time}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Catalyst Service Health */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl
            border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-bold text-slate-900 dark:text-white text-sm">Catalyst Service Health</h2>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success-400" />
                </span>
                <span className="text-xs text-success-500 font-semibold">All Systems Go</span>
              </div>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-800">
              {CATALYST_SERVICES.map((svc, i) => (
                <motion.div key={svc.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 px-5 py-3">
                  <RiServerLine className="text-slate-400 text-base shrink-0" />
                  <div className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-200">{svc.name}</div>
                  <span className="text-xs text-slate-400">{svc.latency}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-success-400 shrink-0" />
                    <span className="text-xs font-semibold text-success-500 capitalize">{svc.status}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
