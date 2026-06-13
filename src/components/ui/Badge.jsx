import { STATUS_BADGE_MAP } from "../../constants";

export default function Badge({ status }) {
  return (
    <span className={`badge ${STATUS_BADGE_MAP[status] ?? "bg-s"}`}>
      {status}
    </span>
  );
}
