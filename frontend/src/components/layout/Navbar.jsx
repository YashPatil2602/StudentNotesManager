import React from "react";
import {
  Bell,
  User,
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

function Navbar() {

  const { user } = useAuth();

  return (
    <header className="navbar">

      <div className="navbar-spacer"></div>


      <div className="navbar-right">

        <button className="notification-btn">

          <Bell size={20} />

          <span className="notification-dot"></span>

        </button>


        <div className="navbar-user-icon">

          <User size={22} />

        </div>


        <div className="navbar-user-info">

          <h4>
            {user?.name || "Student"}
          </h4>

          <p>
            {user?.email || "student@email.com"}
          </p>

        </div>

      </div>

    </header>
  );
}

export default Navbar;