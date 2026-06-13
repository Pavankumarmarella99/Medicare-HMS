import Icon from "./Icon";

export default function EmptyState({ icon = "search", title, description }) {
  return (
    <div className="es">
      <div className="ei">
        <Icon name={icon} size={24} color="var(--s400)" />
      </div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}
