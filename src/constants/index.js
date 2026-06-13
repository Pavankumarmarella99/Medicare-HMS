export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const PATIENT_STATUSES = [
  "Admitted",
  "Under Observation",
  "Surgery Scheduled",
  "Post Surgery",
  "Critical",
  "Stable",
  "Discharged",
];

export const APPOINTMENT_TYPES = [
  "Consultation",
  "Follow-up",
  "Check-up",
  "Emergency",
  "Pre-Surgery",
  "Routine",
  "Emergency Follow-up",
];

export const APPOINTMENT_STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"];

export const APPOINTMENT_TIMES = [
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
];

export const USER_ROLES = ["Admin", "Doctor", "Nurse", "Receptionist"];

export const AVATAR_COLORS = [
  "#0284C7",
  "#0D9488",
  "#7C3AED",
  "#EC4899",
  "#D97706",
  "#16A34A",
  "#DC2626",
  "#2563EB",
];

export const STATUS_BADGE_MAP = {
  Admitted: "bg-b",
  Discharged: "bg-s",
  Critical: "bg-r",
  Stable: "bg-g",
  "Post Surgery": "bg-t",
  "Under Observation": "bg-a",
  "Surgery Scheduled": "bg-p",
  Confirmed: "bg-g",
  Pending: "bg-a",
  Completed: "bg-s",
  Cancelled: "bg-r",
  Paid: "bg-g",
  Partial: "bg-a",
};

export const NAV_ITEMS = [
  { k: "dashboard", ic: "dashboard", l: "Dashboard", sec: "OVERVIEW" },
  { k: "patients", ic: "patients", l: "Patients", sec: null },
  { k: "doctors", ic: "doctors", l: "Doctors", sec: null },
  { k: "appointments", ic: "appointments", l: "Appointments", sec: null },
  { k: "pharmacy", ic: "pharmacy", l: "Pharmacy", sec: "CLINICAL" },
  { k: "billing", ic: "billing", l: "Billing", sec: null },
  { k: "settings", ic: "settings", l: "Settings", sec: "ACCOUNT" },
];

export const PAGE_TITLES = {
  dashboard: "Dashboard",
  patients: "Patients",
  doctors: "Doctors",
  appointments: "Appointments",
  pharmacy: "Pharmacy",
  billing: "Billing & Invoices",
  settings: "Settings",
};

export const LS_KEYS = {
  USER: "mc_user",
  USERS: "mc_users",
  PATIENTS: "mc_patients",
  APPOINTMENTS: "mc_appts",
  MEDICATIONS: "mc_meds",
  BILLS: "mc_bills",
};

export const TOTAL_BEDS = 50;

export const DEMO_CREDENTIALS = {
  email: "admin@medicare.in",
  password: "admin123",
};
