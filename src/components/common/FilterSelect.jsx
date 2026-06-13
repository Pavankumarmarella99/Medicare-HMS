export default function FilterSelect({ value, onChange, options, placeholder = "All" }) {
  return (
    <select className="fs" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}
