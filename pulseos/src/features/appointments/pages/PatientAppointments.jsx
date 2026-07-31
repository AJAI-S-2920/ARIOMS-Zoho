import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiCalendarCheckLine, RiAddLine, RiSearchLine,
  RiHeartPulseLine, RiFileTextLine, RiCapsuleLine,
  RiQrCodeLine, RiTimeLine, RiUserLine,
  RiCloseLine, RiCheckboxCircleLine, RiAlertLine,
  RiCalendarLine, RiStethoscopeLine, RiArrowRightLine,
  RiVideoLine, RiMapPinLine,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { formatDate, formatTime } from "../../../utils/formatters";
import { useAuth } from "../../../context/AuthContext";

const NAV_ITEMS = [
  { path: PATHS.PATIENT_DASHBOARD,     label: "Dashboard",     icon: RiHeartPulseLine    },
  { path: PATHS.PATIENT_APPOINTMENTS,  label: "Appointments",  icon: RiCalendarCheckLine },
  { path: PATHS.PATIENT_REPORTS,       label: "Reports",       icon: RiFileTextLine      },
  { path: PATHS.PATIENT_PRESCRIPTIONS, label: "Prescriptions", icon: RiCapsuleLine       },
  { path: PATHS.PATIENT_QR_CARD,       label: "Emergency Card",icon: RiQrCodeLine        },
  { path: "/patient/profile",          label: "Profile",       icon: RiUserLine          },
];

const DOCTORS = [
  { id: 1, name: "Dr. Ananya Sharma",  specialty: "Cardiologist",   slots: ["09:00 AM","09:30 AM","11:00 AM","02:00 PM","03:30 PM"] },
  { id: 2, name: "Dr. Rajan Mehta",    specialty: "Dermatologist",  slots: ["10:00 AM","10:30 AM","01:00 PM","04:00 PM"] },
  { id: 3, name: "Dr. Kavya Iyer",     specialty: "Neurologist",    slots: ["08:30 AM","11:30 AM","02:30 PM","05:00 PM"] },
  { id: 4, name: "Dr. Suresh Pillai",  specialty: "Orthopedician",  slots: ["09:00 AM","11:00 AM","03:00 PM"] },
];

const APPOINTMENTS = [
  { id: 1, doctor: "Dr. Ananya Sharma",  specialty: "Cardiologist",  date: "2026-08-02", time: "10:30 AM", type: "in-person", status: "confirmed",  reason: "Follow-up – Hypertension",   token: "T-004", location: "Room 204, Block A" },
  { id: 2, doctor: "Dr. Rajan Mehta",    specialty: "Dermatologist", date: "2026-08-08", time: "03:00 PM", type: "in-person", status: "pending",    reason: "Skin rash consultation",      token: "—",     location: "Room 112, Block B" },
  { id: 3, doctor: "Dr. Kavya Iyer",     specialty: "Neurologist",   date: "2026-07-20", time: "11:00 AM", type: "video",     status: "completed",  reason: "Headache and dizziness",      token: "T-007", location: "Online" },
  { id: 4, doctor: "Dr. Ananya Sharma",  specialty: "Cardiologist",  date: "2026-07-05", time: "09:00 AM", type: "in-person", status: "completed",  reason: "ECG Review",                  token: "T-002", location: "Room 204, Block A" },
  { id: 5, doctor: "Dr. Suresh Pillai",  specialty: "Orthopedician", date: "2026-06-18", time: "03:00 PM", type: "in-person", status: "cancelled",  reason: "Knee pain evaluation",        token: "—",     location: "Room 308, Block C" },
];

const STATUS_STYLE = {
  confirmed:  { cls: "bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400", dot: "bg-success-500" },
  pending:    { cls: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",         dot: "bg-amber-500"   },
  completed:  { cls: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",            dot: "bg-slate-400"   },
  cancelled:  { cls: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",                 dot: "bg-red-500"     },
};

const AVATAR_COLORS = ["from-violet-500 to-violet-600","from-primary-500 to-primary-600","from-cyan-500 to-cyan-600","from-amber-500 to-amber-600"];

function BookingModal({ onClose }) {
  const [step,       setStep]       = useState(1);
  const [selDoctor,  setSelDoctor]  = useState(null);
  const [selDate,    setSelDate]    = useState("");
  const [selSlot,    setSelSlot]    = useState("");
  const [reason,     setReason]     = useState("");
  const [apptType,   setApptType]   = useState("in-person");
  const [submitted,  setSubmitted]  = useState(false);

  const today = new Date().toISOString().split("T")[0];

  function submit() {
    if (!selDoctor || !selDate || !selSlot) return;
    setSubmitted(true);
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-700">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="font-bold text-slate-900 dark:text-white text-base">
            {submitted ? "Appointment Requested" : `Book Appointment · Step ${step} of 3`}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <RiCloseLine className="text-lg" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-success-50 dark:bg-success-950/30 border-2 border-success-200 dark:border-success-800 flex items-center justify-center mx-auto mb-4">
                <RiCheckboxCircleLine className="text-success-500 text-3xl" />
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">Appointment Requested!</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-1">
                <span className="font-semibold text-slate-700 dark:text-slate-200">{selDoctor?.name}</span> · {selDate} at {selSlot}
              </p>
              <p className="text-xs text-slate-400 mt-2 mb-6">You'll receive a confirmation notification once the appointment is approved.</p>
              <button onClick={onClose} className="btn-primary w-full justify-center">Done</button>
            </div>
          ) : (
            <>
              {/* Step progress */}
              <div className="flex items-center gap-2 mb-6">
                {[1,2,3].map((s) => (
                  <div key={s} className="flex items-center gap-2 flex-1">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors
                      ${step >= s ? "bg-primary-500 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-400"}`}>
                      {step > s ? <RiCheckboxCircleLine /> : s}
                    </div>
                    {s < 3 && <div className={`h-0.5 flex-1 rounded transition-colors ${step > s ? "bg-primary-500" : "bg-slate-100 dark:bg-slate-800"}`} />}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 mb-5">
                {["", "Select a doctor", "Choose date & time", "Confirm details"][step]}
              </p>

              {/* Step 1: Doctor */}
              {step === 1 && (
                <div className="space-y-3">
                  {DOCTORS.map((doc, i) => (
                    <button key={doc.id} onClick={() => setSelDoctor(doc)}
                      className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all
                        ${selDoctor?.id === doc.id ? "border-primary-500 bg-primary-50 dark:bg-primary-950/30" : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"}`}>
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${AVATAR_COLORS[i % AVATAR_COLORS.length]} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                        {doc.name.charAt(3)}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{doc.name}</div>
                        <div className="text-xs text-slate-400">{doc.specialty}</div>
                      </div>
                      {selDoctor?.id === doc.id && <RiCheckboxCircleLine className="text-primary-500 text-lg" />}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 2: Date & Slot */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Select Date</label>
                    <input type="date" min={today} value={selDate} onChange={(e) => setSelDate(e.target.value)} className="input-field" />
                  </div>
                  {selDate && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Available Slots</label>
                      <div className="grid grid-cols-3 gap-2">
                        {selDoctor?.slots.map((slot) => (
                          <button key={slot} onClick={() => setSelSlot(slot)}
                            className={`py-2.5 px-3 rounded-xl text-xs font-semibold text-center border transition-all
                              ${selSlot === slot ? "border-primary-500 bg-primary-500 text-white" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary-300"}`}>
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Appointment Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[{id:"in-person", icon: RiMapPinLine, label: "In-Person"}, {id:"video", icon: RiVideoLine, label: "Video Call"}].map((t) => (
                        <button key={t.id} onClick={() => setApptType(t.id)}
                          className={`flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-semibold transition-all
                            ${apptType === t.id ? "border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-700 dark:text-primary-300" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}>
                          <t.icon /> {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Confirm */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Doctor</span>
                      <span className="font-semibold text-slate-900 dark:text-white">{selDoctor?.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Specialty</span>
                      <span className="font-semibold text-slate-900 dark:text-white">{selDoctor?.specialty}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Date & Time</span>
                      <span className="font-semibold text-slate-900 dark:text-white">{formatDate(selDate)} · {selSlot}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Type</span>
                      <span className="font-semibold text-slate-900 dark:text-white capitalize">{apptType}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Reason for Visit (optional)</label>
                    <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3}
                      placeholder="Describe your symptoms or reason…"
                      className="input-field resize-none" />
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                {step > 1
                  ? <button onClick={() => setStep((s) => s - 1)} className="btn-secondary text-sm">← Back</button>
                  : <div />
                }
                {step < 3
                  ? <button onClick={() => setStep((s) => s + 1)}
                      disabled={step === 1 ? !selDoctor : !selDate || !selSlot}
                      className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100">
                      Continue →
                    </button>
                  : <button onClick={submit} className="btn-primary text-sm">Confirm Booking</button>
                }
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PatientAppointments() {
  const { user }      = useAuth();
  const [filter,      setFilter]      = useState("upcoming");
  const [search,      setSearch]      = useState("");
  const [showBooking, setShowBooking] = useState(false);

  const now = new Date();
  const filtered = APPOINTMENTS.filter((a) => {
    const isUpcoming  = new Date(a.date) >= now && a.status !== "cancelled";
    const isPast      = new Date(a.date) < now  || a.status === "completed" || a.status === "cancelled";
    const matchFilter = filter === "upcoming" ? isUpcoming : filter === "past" ? isPast : a.status === filter;
    const matchSearch = !search || a.doctor.toLowerCase().includes(search.toLowerCase()) || a.reason.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="patient">
      <div className="p-6 space-y-6 max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">My Appointments</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{APPOINTMENTS.filter(a => new Date(a.date) >= now && a.status !== "cancelled").length} upcoming</p>
          </div>
          <button onClick={() => setShowBooking(true)} className="btn-primary self-start">
            <RiAddLine /> Book Appointment
          </button>
        </motion.div>

        {/* Filters + search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex gap-2">
            {[["upcoming","Upcoming"],["past","Past"],["cancelled","Cancelled"]].map(([val, label]) => (
              <button key={val} onClick={() => setFilter(val)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all
                  ${filter === val ? "bg-primary-600 text-white" : "bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-primary-300"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-xs">
            <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search doctor or reason…" className="input-field pl-10 w-full" />
          </div>
        </div>

        {/* Appointment cards */}
        <div className="space-y-4">
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <RiCalendarCheckLine className="text-4xl text-slate-200 dark:text-slate-700 mb-3" />
              <p className="text-slate-400 text-sm">No appointments found.</p>
              <button onClick={() => setShowBooking(true)} className="mt-4 btn-primary text-sm">Book one now</button>
            </div>
          )}
          {filtered.map((appt, i) => {
            const ss    = STATUS_STYLE[appt.status];
            const grad  = AVATAR_COLORS[appt.id % AVATAR_COLORS.length];
            const isVid = appt.type === "video";
            return (
              <motion.div key={appt.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-white font-bold text-base shrink-0`}>
                    {appt.doctor.charAt(3)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{appt.doctor}</div>
                        <div className="text-xs text-slate-400">{appt.specialty}</div>
                      </div>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full capitalize ${ss.cls}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${ss.dot}`} />{appt.status}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { icon: RiCalendarLine,    val: formatDate(appt.date)  },
                        { icon: RiTimeLine,         val: appt.time             },
                        { icon: isVid ? RiVideoLine : RiMapPinLine, val: appt.location },
                        { icon: RiStethoscopeLine,  val: appt.reason, span: true },
                      ].map(({ icon: Icon, val, span }, idx) => (
                        <div key={idx} className={`flex items-center gap-1.5 ${span ? "sm:col-span-2" : ""}`}>
                          <Icon className="text-slate-400 text-sm shrink-0" />
                          <span className="text-xs text-slate-600 dark:text-slate-300 truncate">{val}</span>
                        </div>
                      ))}
                    </div>

                    {appt.token !== "—" && (
                      <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-50 dark:bg-primary-950/30 border border-primary-100 dark:border-primary-800">
                        <span className="text-xs font-bold text-primary-600 dark:text-primary-400">Token: {appt.token}</span>
                      </div>
                    )}
                  </div>
                </div>

                {appt.status === "confirmed" && (
                  <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-800 flex gap-2">
                    {isVid && <button className="btn-primary text-xs py-2"><RiVideoLine /> Join Call</button>}
                    <button className="btn-secondary text-xs py-2">Reschedule</button>
                    <button className="text-xs px-3 py-2 rounded-xl text-red-500 border border-red-200 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-950/30 font-medium transition-colors">Cancel</button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showBooking && <BookingModal onClose={() => setShowBooking(false)} />}
      </AnimatePresence>
    </DashboardLayout>
  );
}
