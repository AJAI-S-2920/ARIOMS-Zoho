import { useRef } from "react";
import { motion } from "framer-motion";
import {
  RiHeartPulseLine, RiUserLine, RiCalendarCheckLine,
  RiFileTextLine, RiCapsuleLine, RiQrCodeLine,
  RiAlertLine, RiPhoneLine, RiDownloadLine,
  RiShareLine, RiShieldCheckLine, RiDropLine,
  RiMedicineBottleLine, RiFirstAidKitLine,
} from "react-icons/ri";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import { PATHS } from "../../../routes/paths";
import { useAuth } from "../../../context/AuthContext";
import { formatDate, formatAge } from "../../../utils/formatters";

const NAV_ITEMS = [
  { path: PATHS.PATIENT_DASHBOARD,     label: "Dashboard",     icon: RiHeartPulseLine    },
  { path: PATHS.PATIENT_APPOINTMENTS,  label: "Appointments",  icon: RiCalendarCheckLine },
  { path: PATHS.PATIENT_REPORTS,       label: "Reports",       icon: RiFileTextLine      },
  { path: PATHS.PATIENT_PRESCRIPTIONS, label: "Prescriptions", icon: RiCapsuleLine       },
  { path: PATHS.PATIENT_QR_CARD,       label: "Emergency Card",icon: RiQrCodeLine        },
  { path: "/patient/profile",          label: "Profile",       icon: RiUserLine          },
];

// Patient medical data
const PATIENT_DATA = {
  name:        "Arjun Patel",
  dob:         "1990-05-15",
  gender:      "Male",
  bloodGroup:  "O+",
  patientId:   "POS-PAT-00142",
  photo:       null,
  allergies:   ["Penicillin", "Sulfa drugs", "Peanuts"],
  conditions:  ["Hypertension Stage 1", "Hyperlipidaemia"],
  medications: [
    { name: "Amlodipine 5mg",    dose: "Once daily"  },
    { name: "Atorvastatin 10mg", dose: "At bedtime"  },
    { name: "Rosuvastatin 10mg", dose: "Once daily"  },
  ],
  emergencyContacts: [
    { name: "Lakshmi Patel",  relation: "Spouse",   phone: "+91 98765 00001" },
    { name: "Suresh Patel",   relation: "Brother",  phone: "+91 98765 00002" },
  ],
  primaryDoctor: { name: "Dr. Ananya Sharma", specialty: "Cardiologist", phone: "+91 80-2345-6789" },
  lastUpdated:   "2026-07-28",
  hospital:      "PulseOS General Hospital, Bengaluru",
};

// Fake QR code SVG (real implementation would use a QR library)
function QRCode({ value }) {
  // 21x21 grid pattern that looks like a QR code
  const size   = 21;
  const cellPx = 10;
  const dim    = size * cellPx;

  // Deterministic pseudo-random fill from string hash
  function cell(r, c) {
    if ((r < 7 && c < 7) || (r < 7 && c > 13) || (r > 13 && c < 7)) {
      if (r === 0 || r === 6 || c === 0 || c === 6) return true;
      if (r >= 2 && r <= 4 && c >= 2 && c <= 4)     return true;
      if (r === 0 || r === 6 || c === 0 || c === 6) return true;
      return false;
    }
    const hash = [...value].reduce((a, ch, i) => a + ch.charCodeAt(0) * (i + 1), 0);
    return ((hash * (r * size + c + 7)) % 3) !== 0;
  }

  return (
    <svg width={dim} height={dim} viewBox={`0 0 ${dim} ${dim}`} className="rounded-lg" aria-label="Emergency QR Code">
      <rect width={dim} height={dim} fill="white" />
      {Array.from({ length: size }, (_, r) =>
        Array.from({ length: size }, (_, c) =>
          cell(r, c) ? (
            <rect key={`${r}-${c}`} x={c * cellPx} y={r * cellPx} width={cellPx} height={cellPx} fill="#0f172a" />
          ) : null
        )
      )}
      {/* Timing patterns */}
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={`th-${i}`} x={(6 + i * 2) * cellPx} y={6 * cellPx} width={cellPx} height={cellPx} fill={i % 2 === 0 ? "#0f172a" : "white"} />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={`tv-${i}`} x={6 * cellPx} y={(6 + i * 2) * cellPx} width={cellPx} height={cellPx} fill={i % 2 === 0 ? "#0f172a" : "white"} />
      ))}
    </svg>
  );
}

export default function EmergencyQRCard() {
  const { user }  = useAuth();
  const cardRef   = useRef(null);
  const p         = PATIENT_DATA;

  function handleDownload() {
    // In production: use html2canvas or a PDF export library
    alert("In production, this exports the card as a PDF / PNG via Catalyst File Store.");
  }

  function handleShare() {
    if (navigator.share) {
      navigator.share({ title: "My Emergency Medical Card – PulseOS", url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Card link copied to clipboard.");
    }
  }

  return (
    <DashboardLayout navItems={NAV_ITEMS} role="patient">
      <div className="p-6 space-y-6 max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">Emergency QR Medical Card</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Scan this QR in any emergency to access critical medical information instantly — no app required.
            </p>
          </div>
          <div className="flex gap-2 self-start sm:self-auto">
            <button onClick={handleShare}
              className="btn-secondary text-sm">
              <RiShareLine /> Share
            </button>
            <button onClick={handleDownload}
              className="btn-primary text-sm">
              <RiDownloadLine /> Download PDF
            </button>
          </div>
        </motion.div>

        {/* Emergency alert strip */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
          <RiAlertLine className="text-red-500 text-lg shrink-0" />
          <p className="text-sm text-red-700 dark:text-red-300 font-medium">
            This card contains critical medical information. Keep it accessible at all times. QR code links to a live, always-updated emergency profile.
          </p>
        </motion.div>

        {/* The Card */}
        <motion.div ref={cardRef} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden">

          {/* Card top bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-red-600 to-red-700">
            <div className="flex items-center gap-3">
              <RiFirstAidKitLine className="text-white text-2xl" />
              <div>
                <div className="text-white font-black text-lg tracking-wide">EMERGENCY MEDICAL CARD</div>
                <div className="text-red-200 text-xs font-medium">PulseOS · In case of emergency, scan QR below</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-red-200 text-xs">
              <RiShieldCheckLine className="text-white" />
              <span className="hidden sm:block">Powered by Zoho Catalyst</span>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Left: QR + patient ID */}
              <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
                  <QRCode value={`https://pulseos.health/emergency/${p.patientId}`} />
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Patient ID</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white tracking-wide">{p.patientId}</div>
                  <div className="text-xs text-slate-400 mt-1">Updated {formatDate(p.lastUpdated)}</div>
                </div>
                {/* Blood group badge - prominent */}
                <div className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl bg-red-50 dark:bg-red-950/30 border-2 border-red-200 dark:border-red-800">
                  <RiDropLine className="text-red-500 text-2xl" />
                  <div>
                    <div className="text-xs text-red-500 font-bold uppercase tracking-wider">Blood Type</div>
                    <div className="text-3xl font-black text-red-600 dark:text-red-400 leading-none">{p.bloodGroup}</div>
                  </div>
                </div>
              </div>

              {/* Middle: Patient info */}
              <div className="space-y-5">
                {/* Personal */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <RiUserLine className="text-primary-500 text-base" />
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Patient Information</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { label: "Full Name",  val: p.name                              },
                      { label: "Age",        val: formatAge(p.dob) + " · " + p.gender },
                      { label: "Hospital",   val: p.hospital                          },
                    ].map(({ label, val }) => (
                      <div key={label} className="flex items-start gap-2">
                        <span className="text-xs text-slate-400 w-20 shrink-0">{label}</span>
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Allergies */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <RiAlertLine className="text-amber-500 text-base" />
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Allergies</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {p.allergies.map((a) => (
                      <span key={a} className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                        ⚠ {a}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Medical conditions */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <RiHeartPulseLine className="text-red-500 text-base" />
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Medical Conditions</span>
                  </div>
                  <div className="space-y-1.5">
                    {p.conditions.map((c) => (
                      <div key={c} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Medications + contacts */}
              <div className="space-y-5">
                {/* Current medications */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <RiMedicineBottleLine className="text-violet-500 text-base" />
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Current Medications</span>
                  </div>
                  <div className="space-y-2">
                    {p.medications.map((med) => (
                      <div key={med.name} className="flex items-start gap-2 p-2.5 rounded-lg bg-violet-50 dark:bg-violet-950/20 border border-violet-100 dark:border-violet-900">
                        <RiCapsuleLine className="text-violet-400 text-sm shrink-0 mt-0.5" />
                        <div>
                          <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{med.name}</div>
                          <div className="text-xs text-slate-400">{med.dose}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Emergency contacts */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <RiPhoneLine className="text-success-500 text-base" />
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Emergency Contacts</span>
                  </div>
                  <div className="space-y-2">
                    {p.emergencyContacts.map((ec) => (
                      <div key={ec.name} className="p-3 rounded-lg bg-success-50 dark:bg-success-950/20 border border-success-100 dark:border-success-900">
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{ec.name}
                          <span className="font-normal text-slate-400 ml-1">· {ec.relation}</span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <RiPhoneLine className="text-success-400 text-xs" />
                          <a href={`tel:${ec.phone}`} className="text-xs font-semibold text-success-600 dark:text-success-400 hover:underline">{ec.phone}</a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Primary doctor */}
                <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-950/20 border border-primary-100 dark:border-primary-900">
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Primary Doctor</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{p.primaryDoctor.name}</div>
                  <div className="text-xs text-slate-400">{p.primaryDoctor.specialty}</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <RiPhoneLine className="text-primary-400 text-xs" />
                    <a href={`tel:${p.primaryDoctor.phone}`} className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline">{p.primaryDoctor.phone}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card footer */}
          <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex items-center justify-between">
            <span className="text-xs text-slate-400">Scan QR code or visit pulseos.health/emergency/{p.patientId}</span>
            <span className="text-xs font-bold text-primary-500">PulseOS</span>
          </div>
        </motion.div>

        {/* Info note */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="flex items-start gap-3 px-4 py-3 rounded-xl bg-primary-50 dark:bg-primary-950/20 border border-primary-100 dark:border-primary-800/50">
          <RiShieldCheckLine className="text-primary-500 text-lg shrink-0 mt-0.5" />
          <p className="text-xs text-primary-700 dark:text-primary-300 leading-relaxed">
            This card is stored securely on <strong>Zoho Catalyst File Store</strong> and the QR code links to a read-only emergency profile hosted via <strong>Catalyst Functions</strong>.
            No login is required for emergency responders. The profile is always synchronized with your latest medical records.
          </p>
        </motion.div>

      </div>
    </DashboardLayout>
  );
}
