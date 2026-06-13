import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import SearchBar from "../components/common/SearchBar";
import FilterSelect from "../components/common/FilterSelect";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import EmptyState from "../components/ui/EmptyState";
import FormGroup from "../components/common/FormGroup";
import { useToast } from "../context/ToastContext";
import { DOCTORS } from "../data/doctors";
import { formatDate } from "../utils/format";
import {
  APPOINTMENT_TYPES,
  APPOINTMENT_STATUSES,
  APPOINTMENT_TIMES,
} from "../constants";

const BLANK = {
  patientName: "", patientId: "", doctorId: "D001", doctorName: "",
  date: "", time: "10:00 AM", type: "Consultation", status: "Pending", notes: "",
};

export default function AppointmentsPage({ appointments, patients, onAdd, onUpdate, onDelete }) {
  const toast = useToast();
  const [q, setQ] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const filtered = appointments.filter((a) => {
    const matchQ = a.patientName.toLowerCase().includes(q.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(q.toLowerCase()) ||
      a.id.toLowerCase().includes(q.toLowerCase());
    const matchS = !filterStatus || a.status === filterStatus;
    const matchD = !filterDate || a.date === filterDate;
    return matchQ && matchS && matchD;
  });

  const openAdd = () => { setForm(BLANK); setErrors({}); setModal("add"); };
  const openEdit = (a) => { setForm({ ...a }); setErrors({}); setSelected(a); setModal("edit"); };

  const handleDoctorChange = (id) => {
    const doc = DOCTORS.find((d) => d.id === id);
    set("doctorId", id);
    set("doctorName", doc?.name ?? "");
  };

  const handlePatientChange = (id) => {
    const p = patients.find((pt) => pt.id === id);
    set("patientId", id);
    set("patientName", p?.name ?? "");
  };

  const handleSubmit = () => {
    if (!form.patientName.trim()) { setErrors({ pn: "Required" }); return; }
    if (!form.date) { setErrors({ dt: "Required" }); return; }
    setErrors({});

    const doc = DOCTORS.find((d) => d.id === form.doctorId);
    const payload = { ...form, doctorName: doc?.name ?? form.doctorName };

    if (modal === "add") {
      onAdd(payload);
      toast("Appointment Booked", `${form.patientName} on ${form.date}`, "s");
    } else {
      onUpdate(selected.id, payload);
      toast("Appointment Updated", "Changes saved", "s");
    }
    setModal(null);
  };

  const handleStatusChange = (id, status) => {
    onUpdate(id, { status });
    toast("Status Updated", `Marked as ${status}`, "i");
  };

  const handleDelete = () => {
    onDelete(confirmId);
    toast("Appointment Removed", "", "i");
    setConfirmId(null);
  };

  const AppForm = (
    <div className="mb">
      <FormGroup label="Patient" error={errors.pn}>
        <select
          className={errors.pn ? "err" : ""}
          value={form.patientId}
          onChange={(e) => handlePatientChange(e.target.value)}
        >
          <option value="">— Select Patient —</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
          ))}
        </select>
      </FormGroup>
      {form.patientId === "" && (
        <FormGroup label="Or Enter Patient Name">
          <input value={form.patientName} onChange={(e) => set("patientName", e.target.value)} placeholder="Walk-in patient name" />
        </FormGroup>
      )}
      <div className="fr">
        <FormGroup label="Doctor">
          <select value={form.doctorId} onChange={(e) => handleDoctorChange(e.target.value)}>
            {DOCTORS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </FormGroup>
        <FormGroup label="Type">
          <select value={form.type} onChange={(e) => set("type", e.target.value)}>
            {APPOINTMENT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </FormGroup>
      </div>
      <div className="fr">
        <FormGroup label="Date" error={errors.dt}>
          <input type="date" className={errors.dt ? "err" : ""} value={form.date} onChange={(e) => set("date", e.target.value)} />
        </FormGroup>
        <FormGroup label="Time">
          <select value={form.time} onChange={(e) => set("time", e.target.value)}>
            {APPOINTMENT_TIMES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </FormGroup>
      </div>
      <FormGroup label="Status">
        <select value={form.status} onChange={(e) => set("status", e.target.value)}>
          {APPOINTMENT_STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </FormGroup>
      <FormGroup label="Notes (optional)">
        <textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Additional notes…" />
      </FormGroup>
    </div>
  );

  return (
    <div>
      <PageHeader
        title="Appointments"
        subtitle={`${appointments.length} total`}
        actions={
          <button className="btn btn-p btn-sm" onClick={openAdd}>
            <Icon name="plus" size={14} /> Book Appointment
          </button>
        }
      />

      <div className="tb">
        <SearchBar value={q} onChange={setQ} placeholder="Search appointments…" />
        <FilterSelect value={filterStatus} onChange={setFilterStatus} options={APPOINTMENT_STATUSES} placeholder="All Statuses" />
        <input
          type="date"
          className="fs"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          title="Filter by date"
        />
        {filterDate && (
          <button className="btn btn-o btn-sm" onClick={() => setFilterDate("")}>Clear Date</button>
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="appointments" title="No appointments found" description="Book a new appointment or adjust your filters" />
      ) : (
        <div className="al2">
          {filtered.map((a) => (
            <div className="ac" key={a.id}>
              <div className="atb">
                <span className="at">{a.time}</span>
                <span className="ads">{formatDate(a.date)}</span>
              </div>
              <div className="ai" style={{ flex: 1 }}>
                <div className="ap">{a.patientName}</div>
                <div className="adoc">{a.doctorName} · {a.type}</div>
                {a.notes && <div style={{ fontSize: 11.5, color: "var(--s400)", marginTop: 2 }}>{a.notes}</div>}
              </div>
              <div className="aa">
                <Badge status={a.status} />
                <select
                  className="fs"
                  style={{ fontSize: 12, padding: "4px 7px" }}
                  value={a.status}
                  onChange={(e) => handleStatusChange(a.id, e.target.value)}
                >
                  {APPOINTMENT_STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button className="btn btn-gh btn-xs" onClick={() => openEdit(a)} title="Edit">
                  <Icon name="edit" size={13} />
                </button>
                <button className="btn btn-gh btn-xs" style={{ color: "var(--r)" }} onClick={() => setConfirmId(a.id)} title="Delete">
                  <Icon name="trash" size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modal === "add" || modal === "edit"}
        onClose={() => setModal(null)}
        title={modal === "add" ? "Book Appointment" : "Edit Appointment"}
        size="md-md"
      >
        {AppForm}
        <div className="mf">
          <button className="btn btn-o btn-sm" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn btn-p btn-sm" onClick={handleSubmit}>
            {modal === "add" ? "Book" : "Save Changes"}
          </button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!confirmId}
        onCancel={() => setConfirmId(null)}
        onConfirm={handleDelete}
        title="Delete Appointment?"
        message="This appointment record will be permanently removed."
      />
    </div>
  );
}
