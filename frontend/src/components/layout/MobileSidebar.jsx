import React from "react";
import {
  X,
  LayoutDashboard,
  StickyNote,
  FilePlus2,
  User,
  LogOut,
  GraduationCap,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function MobileSidebar({ isOpen, onClose }) {
  const { logout } = useAuth();

  const menuItems = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      title: "My Notes",
      path: "/notes",
      icon: <StickyNote size={20} />,
    },
    {
      title: "Add Note",
      path: "/add-note",
      icon: <FilePlus2 size={20} />,
    },
    {
      title: "Profile",
      path: "/profile",
      icon: <User size={20} />,
    },
  ];

  if (!isOpen) return null;

  return (
    <>
      <div
        className="mobile-sidebar-overlay"
        onClick={onClose}
      />

      <aside className="mobile-sidebar">

        <div className="mobile-sidebar-header">

          <div className="mobile-logo">

            <div className="logo-icon">
              <GraduationCap size={26} />
            </div>

            <div>

              <h2>StudentNotes</h2>

              <span>Manager</span>

            </div>

          </div>

          <button
            className="mobile-close-btn"
            onClick={onClose}
          >
            <X size={22} />
          </button>

        </div>

        <nav className="mobile-menu">

          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                isActive
                  ? "mobile-link active"
                  : "mobile-link"
              }
            >
              {item.icon}

              <span>{item.title}</span>

            </NavLink>
          ))}

        </nav>

        <button
          className="logout-btn"
          onClick={() => {
            logout();
            onClose();
          }}
        >
          <LogOut size={18} />

          Logout

        </button>

      </aside>
    </>
  );
}

export default MobileSidebar;