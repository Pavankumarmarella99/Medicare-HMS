import { useAuth } from "../../context/AuthContext";
import Avatar from "../ui/Avatar";
import Icon from "../ui/Icon";
import { PAGE_TITLES } from "../../constants";

export default function Navbar({ activePage, onToggleSidebar }) {
  const { user } = useAuth();

  return (
    <header className="nb">
      <button className="nb-tog" onClick={onToggleSidebar}>
        <Icon name="menu" size={18} />
      </button>

      <span className="nb-title">{PAGE_TITLES[activePage] ?? activePage}</span>

      <div className="nb-acts">
        <button className="nb-ic">
          <Icon name="search" size={16} />
        </button>

        <button className="nb-ic">
          <Icon name="bell" size={16} />
          <span className="nd" />
        </button>

        <Avatar
          name={user?.name ?? "Admin"}
          size={33}
          style={{ cursor: "pointer" }}
        />
      </div>
    </header>
  );
}
