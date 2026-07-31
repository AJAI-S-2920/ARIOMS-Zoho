import { motion } from "framer-motion";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, LineElement, PointElement, ArcElement,
  Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import StatCard from "../../../components/ui/StatCard";
import { PATHS } from "../../../routes/paths";
import {
  RiHeartPulseLine, RiBarChartBoxLine, RiTeamLine,
  RiSettings3Line, RiShieldCheckLine, RiUserHeartLine,
  RiCalendarCheckLine, RiTimeLine, RiArrowUpLine,
  RiMoneyDollarCircleLine,
} from "react-icons/ri";
import { useAuth } from "../../../context/AuthContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const NAV_ITEMS = [
  { path: PATHS.ADMIN_DASHBOARD, label: "Dashboard", icon: RiHeartPulseLine  },
  { path: PATHS.ADMIN_USERS,     label: "Users",     icon: RiTeamLine        },
  { path: PATHS.ADMIN_ANALYTICS, label: "Analytics", icon: RiBarChartBoxLine },
  { path: PATHS.ADMIN_SETTINGS,  label: "Settings",  icon: RiSettings3Line  },
  { path: "/admin/profile",      label: "Profile",   icon: RiShieldCheckLine },
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const WEEKS  = ["Week 1","Week 2","Week 3","Week 4"];

const chartBaseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { backgroundColor: "#1e293b", titleColor: "#fff", bodyColor: "#94a3b8", cornerRadius: 8, padding: 10 },
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: "#64748b", font: { size: 11 } } },
    y: { grid: { color: "rgba(100,116,139,0.08)" }, ticks: { color: "#64748b", font: { size: 11 } } },
  },
};

const patientGrowthData = {
  labels: MONTHS,
  datasets: [{
    label: "New Patients",
    data: [120, 145, 132, 168, 190, 175, 210, 198, 225, 242, 260, 280],
    backgroundColor: "rgba(59,130,246,0.1)",
    borderColor: "#3b82f6",
    borderWidth: 2.5,
    fill: true,
    tension: 0.4,
    pointBackgroundColor: "#3b82f6",
    pointRadius: 4,
    pointHoverRadius: 6,
  }],
};

const appointmentVolumeData = {
  labels: MONTHS,
  datasets: [
    {
      label: "Completed",
      data: [380, 420, 395, 450, 510, 488, 540, 502, 565, 590, 620, 650],
      backgroundColor: "rgba(34,197,94,0.85)",
      borderRadius: 6,
      borderSkipped: false,
    },
    {
      label: "Cancelled",
      data: [42, 38, 55, 41, 48, 52, 38, 44, 36, 42, 38, 45],
      backgroundColor: "rgba(239,68,68,0.7)",
      borderRadius: 6,
      borderSkipped: false,
    },
  ],
};

const revenueData = {
  labels: MONTHS,
  datasets: [{
    label: "Revenue (₹L)",
    data: [4.2, 5.1, 4.8, 6.2, 7.0, 6.5, 7.8, 7.2, 8.1, 8.8, 9.2, 9.8],
    backgroundColor: "rgba(124,58,237,0.12)",
    borderColor: "#7c3aed",
    borderWidth: 2.5,
    fill: true,
    tension: 0.4,
    pointBackgroundColor: "#7c3aed",
    pointRadius: 4,
  }],
};

const deptLoadData = {
  labels: ["General Medicine", "Cardiology", "Orthopedics", "Pediatrics", "Dermatology", "Neurology", "Other"],
  datasets: [{
    data: [28, 18, 14, 12, 10, 8, 10],
    backgroundColor: ["#3b82f6","#7c3aed","#f59e0b","#22c55e","#ec4899","#06b6d4","#64748b"],
    borderWidth: 0,
    hoverOffset: 10,
  }],
};

const waitTimeData = {
  labels: WEEKS,
  datasets: [{
    label: "Avg Wait (min)",
    data: [28, 24, 20, 18],
    backgroundColor: ["rgba(245,158,11,0.8)","rgba(245,158,11,0.7)","rgba(34,197,94,0.7)","rgba(34,197,94,0.85)"],
    borderRadius: 8,
    borderSkipped: false,
  }],
};

const TOP_DOCTORS = [
  { name: "Dr. Ananya Sharma", dept: "Cardiology",   patients: 142, rating: 4.9, revenue: "₹2.1L" },
  { name: "Dr. Rajan Mehta",   dept: "Dermatology",  patients: 118, rating: 4.7, revenue: "₹1.8L" },
  { name: "Dr. Kavya Iyer",    dept: "Neurology",    patients: 96,  rating: 4.8, revenue: "₹1.6L" },
  { name: "Dr. Suresh Pillai", dept: "Orthopedics",  patients: 88,  rating: 4.6, revenue: "₹1.4L" },
];

export default function AnalyticsDashboard() {
  const { user } = useAuth();
  const role = user?.role || "admin";

  return (
    <DashboardLayout navItems={NAV_ITEMS} role={role}>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">Analytics Dashboard</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Hospital performance overview — Jan to Dec 2026</p>
            </div>
            <div className="flex gap-2">
              {["Today","This Week","This Month","This Year"].map((t, i) => (
                <button key={t}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors
                    ${i === 3
                      ? "bg-primary-600 text-white"
                      : "bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-primary-300"
                    }`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* KPI row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={RiUserHeartLine}         label="Total Patients (YTD)"  value="2,465"  change={18}  color="primary" index={0} />
          <StatCard icon={RiCalendarCheckLine}     label="Appointments (YTD)"    value="6,110"  change={22}  color="success" index={1} />
          <StatCard icon={RiMoneyDollarCircleLine} label="Revenue (YTD)"         value="₹84.6L" change={15}  color="violet"  index={2} />
          <StatCard icon={RiTimeLine}              label="Avg Wait Time (min)"   value="18"     change={-35} changeLabel="vs Jan 2026" color="amber" index={3} />
        </div>

        {/* Patient growth + Revenue */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-card">
            <div className="mb-4">
              <h2 className="font-bold text-slate-900 dark:text-white text-sm">Patient Growth (Monthly)</h2>
              <p className="text-xs text-slate-400 mt-0.5">New patient registrations per month</p>
            </div>
            <div className="h-56">
              <Line data={patientGrowthData} options={chartBaseOptions} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-card">
            <div className="mb-4">
              <h2 className="font-bold text-slate-900 dark:text-white text-sm">Revenue Trend (₹ Lakhs)</h2>
              <p className="text-xs text-slate-400 mt-0.5">Monthly consultation revenue</p>
            </div>
            <div className="h-56">
              <Line data={revenueData} options={{ ...chartBaseOptions, scales: { ...chartBaseOptions.scales, y: { ...chartBaseOptions.scales.y, ticks: { ...chartBaseOptions.scales.y.ticks, callback: (v) => `₹${v}L` } } } }} />
            </div>
          </div>
        </div>

        {/* Appointments volume + dept load */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-slate-900 dark:text-white text-sm">Appointment Volume</h2>
                <p className="text-xs text-slate-400 mt-0.5">Completed vs cancelled per month</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-success-500 inline-block" />Completed</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-red-500 inline-block" />Cancelled</span>
              </div>
            </div>
            <div className="h-52">
              <Bar data={appointmentVolumeData} options={{ ...chartBaseOptions, plugins: { ...chartBaseOptions.plugins, legend: { display: false } } }} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-card">
            <h2 className="font-bold text-slate-900 dark:text-white text-sm mb-1">Department Load</h2>
            <p className="text-xs text-slate-400 mb-4">% of total appointments</p>
            <div className="h-44">
              <Doughnut data={deptLoadData} options={{ responsive: true, maintainAspectRatio: false, cutout: "68%", plugins: { legend: { display: false }, tooltip: { backgroundColor: "#1e293b", titleColor: "#fff", bodyColor: "#94a3b8", cornerRadius: 8 } } }} />
            </div>
            <div className="mt-4 space-y-1.5">
              {deptLoadData.labels.map((label, i) => (
                <div key={label} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: deptLoadData.datasets[0].backgroundColor[i] }} />
                    {label}
                  </span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">{deptLoadData.datasets[0].data[i]}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wait time + top doctors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-card">
            <div className="mb-4">
              <h2 className="font-bold text-slate-900 dark:text-white text-sm">Avg Wait Time Reduction</h2>
              <p className="text-xs text-slate-400 mt-0.5">This month, week over week (minutes)</p>
            </div>
            <div className="h-48">
              <Bar data={waitTimeData} options={chartBaseOptions} />
            </div>
            <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl bg-success-50 dark:bg-success-950/30 border border-success-100 dark:border-success-800/40">
              <RiArrowUpLine className="text-success-500 rotate-180" />
              <span className="text-xs text-success-700 dark:text-success-400 font-medium">
                Wait time reduced by <span className="font-black">36%</span> since Smart Queue activation.
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-bold text-slate-900 dark:text-white text-sm">Top Performing Doctors</h2>
              <p className="text-xs text-slate-400 mt-0.5">Ranked by patient volume — 2026</p>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-800">
              {TOP_DOCTORS.map((doc, i) => (
                <motion.div key={doc.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center text-violet-600 font-bold text-sm shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{doc.name}</div>
                    <div className="text-xs text-slate-400">{doc.dept}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{doc.patients} patients</div>
                    <div className="text-xs text-amber-500">⭐ {doc.rating}</div>
                  </div>
                  <div className="text-right shrink-0 hidden sm:block">
                    <div className="text-xs font-bold text-success-600 dark:text-success-400">{doc.revenue}</div>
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
