import { useState, useMemo } from "react";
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
import { formatDate, formatRupees } from "../utils/format";

const PAYMENT_METHODS = ["Cash", "Card", "UPI", "Insurance", "NEFT"];

const BLANK_BILL = {
  patientName: "", patientId: "", date: new Date().toISOString().split("T")[0],
  items: [{ desc: "", amount: "" }], paid: "", status: "Pending", method: "",
};

export default function BillingPage({ bills, patients, onAdd, onUpdate, onDelete }) {
  const toast = useToast();
  const [q, setQ] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm] = useState(BLANK_BILL);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const overview = useMemo(() => {
    const total = bills.reduce((s, b) => s + b.total, 0);
    const collected = bills.reduce((s, b) => s + b.paid, 0);
    const pending = total - collected;
    return { total, collected, pending };
  }, [bills]);

  const filtered = bills.filter((b) => {
    const matchQ = b.patientName.toLowerCase().includes(q.toLowerCase()) ||
      b.id.toLowerCase().includes(q.toLowerCase());
    const matchS = !filterStatus || b.status === filterStatus;
    return matchQ && matchS;
  });

  const itemTotal = useMemo(
    () => form.items.reduce((s, i) => s + (Number(i.amount) || 0), 0),
    [form.items]
  );

  const openAdd = () => {
    setForm(BLANK_BILL);
    setModal("add");
  };
  const openView = (b) => { setSelected(b); setModal("view"); };

  const updateItem = (idx, key, val) => {
    const items = form.items.map((it, i) => i === idx ? { ...it, [key]: val } : it);
    set("items", items);
  };
  const addItem = () => set("items", [...form.items, { desc: "", amount: "" }]);
  const removeItem = (idx) => set("items", form.items.filter((_, i) => i !== idx));

  const handlePatientSelect = (id) => {
    const p = patients.find((pt) => pt.id === id);
    set("patientId", id);
    set("patientName", p?.name ?? "");
  };

  const handleSubmit = () => {
    if (!form.patientName.trim()) return;
    const payload = {
      ...form,
      items: form.items.map((it) => ({ ...it, amount: Number(it.amount) || 0 })),
      total: itemTotal,
      paid: Number(form.paid) || 0,
      status: Number(form.paid) >= itemTotal ? "Paid" : Number(form.paid) > 0 ? "Partial" : "Pending",
    };
    onAdd(payload);
    toast("Invoice Created", `${form.patientName} · ${formatRupees(itemTotal)}`, "s");
    setModal(null);
  };

  const handleMarkPaid = (b) => {
    onUpdate(b.id, { paid: b.total, status: "Paid" });
    toast("Marked as Paid", b.id, "s");
  };

  const handleDelete = () => {
    onDelete(confirmId);
    toast("Invoice Removed", "", "i");
    setConfirmId(null);
  };

  return (
    <div>
      <PageHeader
        title="Billing & Invoices"
        subtitle={`${bills.length} invoices`}
        actions={
          <button className="btn btn-p btn-sm" onClick={openAdd}>
            <Icon name="plus" size={14} /> New Invoice
          </button>
        }
      />

      {/* Overview */}
      <div className="bov">
        {[
          { l: "Total Billed", v: formatRupees(overview.total), s: `${bills.length} invoices` },
          { l: "Collected", v: formatRupees(overview.collected), s: `${bills.filter((b) => b.status === "Paid").length} paid` },
          { l: "Pending", v: formatRupees(overview.pending), s: `${bills.filter((b) => b.status !== "Paid").length} outstanding` },
        ].map((o) => (
          <div className="boi" key={o.l}>
            <div className="bol">{o.l}</div>
            <div className="bov2">{o.v}</div>
            <div className="bos">{o.s}</div>
          </div>
        ))}
      </div>

      <div className="tb">
        <SearchBar value={q} onChange={setQ} placeholder="Search invoices…" />
        <FilterSelect value={filterStatus} onChange={setFilterStatus} options={["Paid", "Partial", "Pending"]} placeholder="All Statuses" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="billing" title="No invoices found" description="Create a new invoice or adjust your filters" />
      ) : (
        filtered.map((b) => (
          <div className="ic" key={b.id}>
            <div className="ict">
              <div>
                <div className="iid">{b.id}</div>
                <div className="ipn">{b.patientName}</div>
                <div className="idt">{formatDate(b.date)}{b.method ? ` · ${b.method}` : ""}</div>
              </div>
              <Badge status={b.status} />
            </div>

            <div className="ii">
              {b.items.map((it, i) => (
                <div className="iit" key={i}>
                  <span>{it.desc}</span>
                  <span>{formatRupees(it.amount)}</span>
                </div>
              ))}
            </div>

            <div className="itr">
              <div>
                <span className="itl">Total: </span>
                <span className="ita">{formatRupees(b.total)}</span>
                {b.paid < b.total && (
                  <span style={{ fontSize: 12, color: "var(--a)", marginLeft: 8 }}>
                    Paid: {formatRupees(b.paid)}
                  </span>
                )}
              </div>
              <div className="ia">
                <button className="btn btn-o btn-xs" onClick={() => openView(b)}>
                  <Icon name="eye" size={12} /> View
                </button>
                {b.status !== "Paid" && (
                  <button className="btn btn-t btn-xs" onClick={() => handleMarkPaid(b)}>
                    Mark Paid
                  </button>
                )}
                <button className="btn btn-gh btn-xs" style={{ color: "var(--r)" }} onClick={() => setConfirmId(b.id)}>
                  <Icon name="trash" size={12} />
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      {/* New Invoice Modal */}
      <Modal open={modal === "add"} onClose={() => setModal(null)} title="New Invoice" size="md-lg">
        <div className="mb">
          <div className="fr">
            <FormGroup label="Patient">
              <select value={form.patientId} onChange={(e) => handlePatientSelect(e.target.value)}>
                <option value="">— Select Patient —</option>
                {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Date">
              <input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
            </FormGroup>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12.5, fontWeight: 600, color: "var(--s600)", textTransform: "uppercase", letterSpacing: ".3px", display: "block", marginBottom: 7 }}>
              Line Items
            </label>
            {form.items.map((it, idx) => (
              <div key={idx} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "center" }}>
                <input
                  style={{ flex: 2, padding: "8px 11px", border: "1.5px solid var(--s200)", borderRadius: 7, fontSize: 13.5 }}
                  value={it.desc}
                  onChange={(e) => updateItem(idx, "desc", e.target.value)}
                  placeholder="Description"
                />
                <input
                  type="number"
                  style={{ width: 110, padding: "8px 11px", border: "1.5px solid var(--s200)", borderRadius: 7, fontSize: 13.5 }}
                  value={it.amount}
                  onChange={(e) => updateItem(idx, "amount", e.target.value)}
                  placeholder="₹ Amount"
                  min={0}
                />
                {form.items.length > 1 && (
                  <button className="btn btn-gh btn-xs" style={{ color: "var(--r)" }} onClick={() => removeItem(idx)}>
                    <Icon name="close" size={12} />
                  </button>
                )}
              </div>
            ))}
            <button className="btn btn-o btn-xs" onClick={addItem}>
              <Icon name="plus" size={12} /> Add Item
            </button>
            <div style={{ textAlign: "right", fontWeight: 700, fontSize: 15, color: "var(--s900)", marginTop: 8 }}>
              Total: {formatRupees(itemTotal)}
            </div>
          </div>

          <div className="fr">
            <FormGroup label="Amount Paid (₹)">
              <input type="number" value={form.paid} onChange={(e) => set("paid", e.target.value)} placeholder="0" min={0} />
            </FormGroup>
            <FormGroup label="Payment Method">
              <select value={form.method} onChange={(e) => set("method", e.target.value)}>
                <option value="">— None —</option>
                {PAYMENT_METHODS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </FormGroup>
          </div>
        </div>
        <div className="mf">
          <button className="btn btn-o btn-sm" onClick={() => setModal(null)}>Cancel</button>
          <button className="btn btn-p btn-sm" onClick={handleSubmit}>Create Invoice</button>
        </div>
      </Modal>

      {/* View Invoice Modal */}
      {selected && (
        <Modal open={modal === "view"} onClose={() => setModal(null)} title={`Invoice ${selected.id}`} size="md-md">
          <div className="mb" style={{ paddingBottom: 4 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, color: "var(--s900)" }}>{selected.patientName}</div>
                <div style={{ fontSize: 12.5, color: "var(--s400)", marginTop: 2 }}>{formatDate(selected.date)}</div>
              </div>
              <Badge status={selected.status} />
            </div>
            {selected.items.map((it, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--s100)", fontSize: 13.5, color: "var(--s600)" }}>
                <span>{it.desc}</span>
                <span>{formatRupees(it.amount)}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 0", fontWeight: 700, fontSize: 15, color: "var(--s900)" }}>
              <span>Total</span>
              <span>{formatRupees(selected.total)}</span>
            </div>
            {selected.paid < selected.total && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--a)", paddingTop: 4 }}>
                <span>Paid</span>
                <span>{formatRupees(selected.paid)}</span>
              </div>
            )}
            {selected.method && (
              <div style={{ fontSize: 12.5, color: "var(--s400)", marginTop: 8 }}>Payment via {selected.method}</div>
            )}
          </div>
          <div className="mf">
            <button className="btn btn-o btn-sm" onClick={() => setModal(null)}>Close</button>
            {selected.status !== "Paid" && (
              <button className="btn btn-p btn-sm" onClick={() => { handleMarkPaid(selected); setModal(null); }}>
                Mark as Paid
              </button>
            )}
          </div>
        </Modal>
      )}

      <ConfirmDialog
        open={!!confirmId}
        onCancel={() => setConfirmId(null)}
        onConfirm={handleDelete}
        title="Delete Invoice?"
        message="This invoice will be permanently deleted. This action cannot be undone."
      />
    </div>
  );
}
