import React from "react";
import {
  BookOpen,
  LayoutDashboard,
  FilePlus2,
  StickyNote,
  User,
  LogOut,
  GraduationCap,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Sidebar() {
  const { logout } = useAuth();

  const menuItems = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/dashboard",
    },
    {
      title: "My Notes",
      icon: <StickyNote size={20} />,
      path: "/notes",
    },
    {
      title: "Add Note",
      icon: <FilePlus2 size={20} />,
      path: "/notes/new",
    },
    {
      title: "Profile",
      icon: <User size={20} />,
      path: "/profile",
    },
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">

        <div className="logo-icon">
          <GraduationCap size={28} />
        </div>

        <div>
          <h2>StudentNotes</h2>
          <span>Manager</span>
        </div>

      </div>

      <nav className="sidebar-menu">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/notes"}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            {item.icon}

            <span>
              {item.title}
            </span>

          </NavLink>
        ))}

      </nav>

      <div className="sidebar-bottom">

        <div className="sidebar-help">

          <BookOpen size={20} />

          <div>
            <h4>Study Smart</h4>
            <p>Organize your notes efficiently.</p>
          </div>

        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>
  );
}

export default Sidebar;