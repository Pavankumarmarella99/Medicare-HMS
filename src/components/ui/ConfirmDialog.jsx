import Modal from "./Modal";
import Icon from "./Icon";

export default function ConfirmDialog({ open, onConfirm, onCancel, title, message }) {
  return (
    <Modal open={open} onClose={onCancel} title="Confirm" size="md-sm">
      <div className="mb" style={{ textAlign: "center", paddingBottom: 4 }}>
        <div className="ci">
          <Icon name="trash" size={20} />
        </div>
        <p style={{ fontWeight: 600, fontSize: 15, color: "var(--s900)", marginBottom: 7 }}>
          {title}
        </p>
        <p style={{ fontSize: 13, color: "var(--s400)", lineHeight: 1.6 }}>{message}</p>
      </div>
      <div className="mf">
        <button className="btn btn-o btn-sm" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-d btn-sm" onClick={onConfirm}>
          Delete
        </button>
      </div>
    </Modal>
  );
}
