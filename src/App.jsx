import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import AppLayout from "./components/layout/AppLayout";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import PatientsPage from "./pages/PatientsPage";
import DoctorsPage from "./pages/DoctorsPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import PharmacyPage from "./pages/PharmacyPage";
import BillingPage from "./pages/BillingPage";
import SettingsPage from "./pages/SettingsPage";
import { usePatients } from "./hooks/usePatients";
import { useAppointments } from "./hooks/useAppointments";
import { useMedications } from "./hooks/useMedications";
import { useBills } from "./hooks/useBills";

function AppRoutes() {
  const { user } = useAuth();
  const [page, setPage] = useState("dashboard");

  const { patients, addPatient, updatePatient, deletePatient } = usePatients();
  const { appointments, addAppointment, updateAppointment, deleteAppointment } = useAppointments();
  const { medications, addMedication, updateMedication, deleteMedication } = useMedications();
  const { bills, addBill, updateBill, deleteBill } = useBills();

  if (!user) return <AuthPage />;

  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return <DashboardPage patients={patients} appointments={appointments} />;
      case "patients":
        return (
          <PatientsPage
            patients={patients}
            onAdd={addPatient}
            onUpdate={updatePatient}
            onDelete={deletePatient}
          />
        );
      case "doctors":
        return <DoctorsPage patients={patients} />;
      case "appointments":
        return (
          <AppointmentsPage
            appointments={appointments}
            patients={patients}
            onAdd={addAppointment}
            onUpdate={updateAppointment}
            onDelete={deleteAppointment}
          />
        );
      case "pharmacy":
        return (
          <PharmacyPage
            medications={medications}
            onAdd={addMedication}
            onUpdate={updateMedication}
            onDelete={deleteMedication}
          />
        );
      case "billing":
        return (
          <BillingPage
            bills={bills}
            patients={patients}
            onAdd={addBill}
            onUpdate={updateBill}
            onDelete={deleteBill}
          />
        );
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardPage patients={patients} appointments={appointments} />;
    }
  };

  return (
    <AppLayout activePage={page} onNav={setPage}>
      {renderPage()}
    </AppLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </AuthProvider>
  );
}
