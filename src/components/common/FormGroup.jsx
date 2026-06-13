export default function FormGroup({ label, error, children }) {
  return (
    <div className="fg">
      {label && <label>{label}</label>}
      {children}
      {error && <div className="em">{error}</div>}
    </div>
  );
}
