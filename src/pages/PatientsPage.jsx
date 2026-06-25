import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import SearchBar from "../components/common/SearchBar";
import FilterSelect from "../components/common/FilterSelect";
import Badge from "../components/ui/Badge";
import Avatar from "../components/ui/Avatar";
import Icon from "../components/ui/Icon";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import EmptyState from "../components/ui/EmptyState";
import FormGroup from "../components/common/FormGroup";
import { useToast } from "../context/ToastContext";
import { DOCTORS } from "../data/doctors";
import { formatDate } from "../utils/format";
import { validatePatient } from "../utils/validation";
import {
  PATIENT_STATUSES,
  BLOOD_GROUPS,
} from "../constants";

const BLANK = {
  name: "", age: "", gender: "Male", blood: "O+", disease: "",
  contact: "", address: "", emergency: "", status: "Admitted",
  doctorId: "D001",
};

export default function PatientsPage({ patients, onAdd, onUpdate, onDelete }) {
  const toast = useToast();
  const [q, setQ] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [modal, setModal] = useState(null); // null | 'add' | 'edit' | 'view'
  const [selected, setSelected] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const filtered = patients.filter((p) => {
    const matchQ = p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.id.toLowerCase().includes(q.toLowerCase()) ||
      p.disease.toLowerCase().includes(q.toLowerCase());
    const matchS = !filterStatus || p.status === filterStatus;
    return matchQ && matchS;
  });

  const openAdd = () => { setForm(BLANK); setErrors({}); setModal("add"); };
  const openEdit = (p) => { setForm({ ...p }); setErrors({}); setSelected(p); setModal("edit"); };
  const openView = (p) => { setSelected(p); setModal("view"); };

  const handleSubmit = () => {
    const errs = validatePatient(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (modal === "add") {
      onAdd(form);
      toast("Patient Added", `${form.name} admitted successfully`, "s");
    } else {
      onUpdate(selected.id, form);
      toast("Patient Updated", `${form.name} record updated`, "s");
    }
    setModal(null);
  };

  const handleDelete = () => {
    onDelete(confirmId);
    toast("Patient Removed", "Record deleted", "i");
    setConfirmId(null);
  };

  const doctor = (id) => DOCTORS.find((d) => d.id === id);
  const totalPatients = patients.length;

const admittedPatients = patients.filter(
  (p) => p.status === "Admitted"
).length;

const dischargedPatients = patients.filter(
  (p) => p.status === "Discharged"
).length;

const criticalPatients = patients.filter(
  (p) => p.status === "Critical"
).length;

  const PatientForm = (
    <div className="mb">
      <div className="fr">
        <FormGroup label="Full Name" error={errors.name}>
          <input className={errors.name ? "err" : ""} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Patient full name" />
        </FormGroup>
        <FormGroup label="Age" error={errors.age}>
          <input type="number" className={errors.age ? "err" : ""} value={form.age} onChange={(e) => set("age", e.target.value)} placeholder="Age" min={1} max={120} />
        </FormGroup>
      </div>
      <div className="fr">
        <FormGroup label="Gender">
          <select value={form.gender} onChange={(e) => set("gender", e.target.value)}>
            {["Male", "Female", "Other"].map((g) => <option key={g}>{g}</option>)}
          </select>
        </FormGroup>
        <FormGroup label="Blood Group">
          <select value={form.blood} onChange={(e) => set("blood", e.target.value)}>
            {BLOOD_GROUPS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </FormGroup>
      </div>
      <FormGroup label="Diagnosis / Condition" error={errors.disease}>
        <input className={errors.disease ? "err" : ""} value={form.disease} onChange={(e) => set("disease", e.target.value)} placeholder="e.g. Hypertension" />
      </FormGroup>
      <div className="fr">
        <FormGroup label="Contact" error={errors.contact}>
          <input className={errors.contact ? "err" : ""} value={form.contact} onChange={(e) => set("contact", e.target.value)} placeholder="+91 98765 43210" />
        </FormGroup>
        <FormGroup label="Emergency Contact">
          <input value={form.emergency} onChange={(e) => set("emergency", e.target.value)} placeholder="+91 98765 43210" />
        </FormGroup>
      </div>
      <FormGroup label="Address">
        <input value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="Street, City" />
      </FormGroup>
      <div className="fr">
        <FormGroup label="Assigned Doctor">
          <select value={form.doctorId} onChange={(e) => set("doctorId", e.target.value)}>
            {DOCTORS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </FormGroup>
        <FormGroup label="Status">
          <select value={form.status} onChange={(e) => set("status", e.target.value)}>
            {PATIENT_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </FormGroup>
      </div>
    </div>
  );

  return (
    <div>
      <PageHeader
        title="Patients"
        subtitle={`${totalPatients} total · ${admittedPatients} admitted`}
        actions={
          <button className="btn btn-p btn-sm" onClick={openAdd}>
            <Icon name="plus" size={14} /> Add Patient
          </button>
        }
      />
      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
    marginBottom: "20px",
  }}
>
  <div className="card">
    <h4>Total Patients</h4>
    <h2>{totalPatients}</h2>
  </div>

  <div className="card">
    <h4>Admitted</h4>
    <h2>{admittedPatients}</h2>
  </div>

  <div className="card">
    <h4>Discharged</h4>
    <h2>{dischargedPatients}</h2>
  </div>

  <div className="card">
    <h4>Critical</h4>
    <h2>{criticalPatients}</h2>
  </div>
</div>

      <div className="tb">
        <SearchBar value={q} onChange={setQ} placeholder="Search patients…" />
        <FilterSelect value={filterStatus} onChange={setFilterStatus} options={PATIENT_STATUSES} placeholder="All Statuses" />
      </div>

      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Condition</th>
              <th>Doctor</th>
              <th>Admitted</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6}><EmptyState icon="patients" title="No patients found" description="Try a different search or filter" /></td></tr>
            ) : (
              filtered.map((p) => {
                const doc = doctor(p.doctorId);
                
                return (
                  <tr key={p.id}>
                    <td>
                      <div className="tn">
                        <Avatar name={p.name} size={32} />
                        <div>
                          <div className="tm">{p.name}</div>
                          <div className="tsb">{p.id} · {p.age}y {p.gender} · {p.blood}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: 12.5 }}>{p.disease}</td>
                    <td style={{ fontSize: 12.5, color: "var(--s500)" }}>{doc?.name ?? "—"}</td>
                    <td style={{ fontSize: 12.5, color: "var(--s400)" }}>{formatDate(p.admitted)}</td>
                    <td><Badge status={p.status} /></td>
                    <td>
                      <div className="ta">
                        <button className="btn btn-gh btn-xs" onClick={() => openView(p)} title="View">
                          <Icon name="eye" size={13} />
                        </button>
                        <button className="btn btn-gh btn-xs" onClick={() => openEdit(p)} title="Edit">
                          <Icon name="edit" size={13} />
                        </button>
                        <button className="btn btn-gh btn-xs" style={{ color: "var(--r)" }} onClick={() => setConfirmId(p.id)} title="Delete">
                          <Icon name="trash" size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      <Modal
        open={modal === "add" || modal === "edit"}
        onClose={() => setModal(null)}
        title={modal === "add" ? "Add New Patient" : "Edit Patient"}
        size="md-lg"
      >
        {PatientForm}
        <div className="mf">
          <button className="btn btn-o btn-sm" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn btn-p btn-sm" onClick={handleSubmit}>
            {modal === "add" ? "Add Patient" : "Save Changes"}
          </button>
        </div>
      </Modal>

      {/* View Modal */}
      {selected && (
        <Modal open={modal === "view"} onClose={() => setModal(null)} title="Patient Details" size="md-md">
          <div className="mb" style={{ paddingBottom: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <Avatar name={selected.name} size={54} borderRadius={12} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 17, color: "var(--s900)" }}>{selected.name}</div>
                <div style={{ fontSize: 12.5, color: "var(--s400)", marginTop: 2 }}>{selected.id} · {selected.age}y {selected.gender} · {selected.blood}</div>
                <div style={{ marginTop: 6 }}><Badge status={selected.status} /></div>
              </div>
            </div>
            <div className="dg3">
              {[
                ["Condition", selected.disease],
                ["Doctor", doctor(selected.doctorId)?.name ?? "—"],
                ["Admitted", formatDate(selected.admitted)],
                ["Contact", selected.contact],
                ["Emergency", selected.emergency || "—"],
                ["Address", selected.address || "—"],
              ].map(([l, v]) => (
                <div className="di" key={l}>
                  <div className="dl">{l}</div>
                  <div className="dv">{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mf">
            <button className="btn btn-o btn-sm" onClick={() => setModal(null)}>Close</button>
            <button className="btn btn-p btn-sm" onClick={() => openEdit(selected)}>Edit</button>
          </div>
        </Modal>
      )}

      <ConfirmDialog
        open={!!confirmId}
        onCancel={() => setConfirmId(null)}
        onConfirm={handleDelete}
        title="Delete Patient?"
        message="This will permanently remove the patient record. This action cannot be undone."
      />
    </div>
  );
}
