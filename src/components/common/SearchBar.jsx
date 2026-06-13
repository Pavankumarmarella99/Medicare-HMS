import Icon from "../ui/Icon";

export default function SearchBar({ value, onChange, placeholder = "Search..." }) {
  return (
    <div className="sw">
      <Icon name="search" size={15} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
