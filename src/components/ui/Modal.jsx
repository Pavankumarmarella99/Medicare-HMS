import Icon from "./Icon";

export default function Modal({ open, onClose, title, size = "md-md", children }) {
  if (!open) return null;

  return (
    <div
      className="mo"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={`md ${size}`}>
        <div className="mh">
          <h3>{title}</h3>
          <button className="mc" onClick={onClose}>
            <Icon name="close" size={17} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
