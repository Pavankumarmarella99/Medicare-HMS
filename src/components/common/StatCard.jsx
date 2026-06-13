import Icon from "../ui/Icon";

export default function StatCard({ label, value, icon, color = "bl", trend, trendDir = "up" }) {
  return (
    <div className={`sc ${color}`}>
      <div className="sc-hd">
        <div className={`sc-ic ${color}`}>
          <Icon name={icon} size={18} />
        </div>
        {trend !== undefined && (
          <span className={`sc-tr ${trendDir}`}>{trend}</span>
        )}
      </div>
      <div className="sc-val">{value}</div>
      <div className="sc-lbl">{label}</div>
    </div>
  );
}
