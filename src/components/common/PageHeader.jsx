export default function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="ph">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actions && <div className="ph-acts">{actions}</div>}
    </div>
  );
}
