import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function AppLayout({ activePage, onNav, children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="app">
      <Sidebar
        active={activePage}
        onNav={onNav}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      <div className="main">
        <Navbar
          activePage={activePage}
          onToggleSidebar={() => setCollapsed((c) => !c)}
        />
        <main className="pc">{children}</main>
      </div>
    </div>
  );
}
