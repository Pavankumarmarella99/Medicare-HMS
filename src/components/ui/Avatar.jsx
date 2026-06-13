import { getAvatarColor, getInitials } from "../../utils/avatar";

export default function Avatar({ name, size = 34, borderRadius = "50%", fontSize }) {
  return (
    <div
      className="av"
      style={{
        width: size,
        height: size,
        background: getAvatarColor(name),
        borderRadius,
        fontSize: fontSize ?? Math.floor(size * 0.37),
      }}
    >
      {getInitials(name)}
    </div>
  );
}
