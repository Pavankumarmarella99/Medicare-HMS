import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import SearchBar from "../components/common/SearchBar";
import FilterSelect from "../components/common/FilterSelect";
import Icon from "../components/ui/Icon";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import EmptyState from "../components/ui/EmptyState";
import FormGroup from "../components/common/FormGroup";
import { useToast } from "../context/ToastContext";

const CATEGORIES = [
  "Antidiabetic", "Antihypertensive", "Cholesterol", "Antiplatelet",
  "Analgesic", "Antacid", "Antibiotic", "IV Fluid", "Opioid Analgesic",
  "Anticoagulant", "Thyroid",
];

const BLANK = {
  name: "", category: "Analgesic", stock: "", unit: "Tablets",
  minStock: "", price: "", expiry: "",
};

export default function PharmacyPage({ medications, onAdd, onUpdate, onDelete }) {
  const toast = useToast();
  const [q, setQ] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [filterAlert, setFilterAlert] = useState(false);
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm] = useState(BLANK);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const lowStock = medications.filter((m) => m.stock <= m.minStock);

  const filtered = medications.filter((m) => {
    const matchQ = m.name.toLowerCase().includes(q.toLowerCase()) ||
      m.category.toLowerCase().includes(q.toLowerCase());
    const matchC = !filterCat || m.category === filterCat;
    const matchA = !filterAlert || m.stock <= m.minStock;
    return matchQ && matchC && matchA;
  });

  const openAdd = () => { setForm(BLANK); setModal("add"); };
  const openEdit = (m) => { setForm({ ...m }); setSelected(m); setModal("edit"); };

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    const payload = { ...form, stock: Number(form.stock), minStock: Number(form.minStock), price: Number(form.price) };
    if (modal === "add") {
      onAdd(payload);
      toast("Medication Added", form.name, "s");
    } else {
      onUpdate(selected.id, payload);
      toast("Medication Updated", form.name, "s");
    }
    setModal(null);
  };

  const handleDelete = () => {
    onDelete(confirmId);
    toast("Medication Removed", "", "i");
    setConfirmId(null);
  };

  const stockPct = (m) => Math.min(100, Math.round((m.stock / Math.max(m.minStock * 3, 1)) * 100));
  const stockColor = (m) => {
    const pct = stockPct(m);
    if (pct <= 30) return "var(--r)";
    if (pct <= 60) return "var(--a)";
    return "var(--g)";
  };

  const MedForm = (
    <div className="mb">
      <FormGroup label="Medication Name">
        <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Metformin 500mg" />
      </FormGroup>
      <div className="fr">
        <FormGroup label="Category">
          <select value={form.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </FormGroup>
        <FormGroup label="Unit">
          <select value={form.unit} onChange={(e) => set("unit", e.target.value)}>
            {["Tablets", "Capsules", "Vials", "Bottles", "Ampoules", "Syrup"].map((u) => <option key={u}>{u}</option>)}
          </select>
        </FormGroup>
      </div>
      <div className="fr">
        <FormGroup label="Current Stock">
          <input type="number" value={form.stock} onChange={(e) => set("stock", e.target.value)} placeholder="0" min={0} />
        </FormGroup>
        <FormGroup label="Min Stock Level">
          <input type="number" value={form.minStock} onChange={(e) => set("minStock", e.target.value)} placeholder="0" min={0} />
        </FormGroup>
      </div>
      <div className="fr">
        <FormGroup label="Price per Unit (₹)">
          <input type="number" value={form.price} onChange={(e) => set("price", e.target.value)} placeholder="0.00" min={0} step={0.01} />
        </FormGroup>
        <FormGroup label="Expiry Date">
          <input type="date" value={form.expiry} onChange={(e) => set("expiry", e.target.value)} />
        </FormGroup>
      </div>
    </div>
  );

  return (
    <div>
      <PageHeader
        title="Pharmacy"
        subtitle={`${medications.length} medications · ${lowStock.length} low stock alerts`}
        actions={
          <button className="btn btn-p btn-sm" onClick={openAdd}>
            <Icon name="plus" size={14} /> Add Medication
          </button>
        }
      />

      {lowStock.length > 0 && (
        <div className="sa">
          <Icon name="alert" size={16} color="#92400E" />
          <span>
            <strong>{lowStock.length} medication{lowStock.length > 1 ? "s" : ""}</strong> below minimum stock level:{" "}
            {lowStock.map((m) => m.name).join(", ")}
          </span>
        </div>
      )}

      <div className="tb">
        <SearchBar value={q} onChange={setQ} placeholder="Search medications…" />
        <FilterSelect value={filterCat} onChange={setFilterCat} options={CATEGORIES} placeholder="All Categories" />
        <button
          className={`btn btn-sm ${filterAlert ? "btn-t" : "btn-o"}`}
          onClick={() => setFilterAlert((v) => !v)}
        >
          <Icon name="alert" size={13} /> Low Stock Only
        </button>
      </div>

      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Medication</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Price</th>
              <th>Expiry</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6}><EmptyState icon="pharmacy" title="No medications found" description="Try adjusting your search or filters" /></td></tr>
            ) : (
              filtered.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div className="tm">{m.name}</div>
                    <div className="tsb">{m.id} · {m.unit}</div>
                  </td>
                  <td style={{ fontSize: 12.5 }}>{m.category}</td>
                  <td>
                    <div style={{ minWidth: 110 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4, color: m.stock <= m.minStock ? "var(--r)" : "var(--s600)" }}>
                        <span style={{ fontWeight: 500 }}>{m.stock} {m.unit}</span>
                        <span style={{ color: "var(--s400)" }}>Min: {m.minStock}</span>
                      </div>
                      <div className="stb">
                        <div className="stf" style={{ width: `${stockPct(m)}%`, background: stockColor(m) }} />
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 12.5 }}>₹{m.price.toFixed(2)}</td>
                  <td style={{ fontSize: 12.5, color: "var(--s400)" }}>{m.expiry}</td>
                  <td>
                    <div className="ta">
                      <button className="btn btn-gh btn-xs" onClick={() => openEdit(m)} title="Edit">
                        <Icon name="edit" size={13} />
                      </button>
                      <button className="btn btn-gh btn-xs" style={{ color: "var(--r)" }} onClick={() => setConfirmId(m.id)} title="Delete">
                        <Icon name="trash" size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={modal === "add" || modal === "edit"}
        onClose={() => setModal(null)}
        title={modal === "add" ? "Add Medication" : "Edit Medication"}
        size="md-md"
      >
        {MedForm}
        <div className="mf">
          <button className="btn btn-o btn-sm" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn btn-p btn-sm" onClick={handleSubmit}>
            {modal === "add" ? "Add" : "Save Changes"}
          </button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!confirmId}
        onCancel={() => setConfirmId(null)}
        onConfirm={handleDelete}
        title="Delete Medication?"
        message="This medication record will be permanently removed from inventory."
      />
    </div>
  );
}
