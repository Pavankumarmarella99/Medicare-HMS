export default function Card({ title, subtitle, action, children, style }) {
  return (
    <div className="card" style={style}>
      {(title || action) && (
        <div className="ch">
          <div>
            <span className="ct">{title}</span>
            {subtitle && <div className="cs">{subtitle}</div>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="cb">{children}</div>
    </div>
  );
}
