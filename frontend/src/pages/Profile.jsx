import React from "react";
import {
  User,
  Mail,
  Shield,
  LogOut,
} from "lucide-react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

import { useAuth } from "../hooks/useAuth";

import "../styles/profile.css";

function Profile() {
  const { user, logout } = useAuth();

  return (
    <div className="profile-page">

      <Card hover={false}>

        <div className="profile-header">

          <div className="profile-avatar">

            <User size={55} />

          </div>

          <div>

            <h2>
              {user?.name || "Student"}
            </h2>

            <p>
              Student Notes Manager User
            </p>

          </div>

        </div>

      </Card>

      <Card
        title="Account Information"
        subtitle="Your account details"
        hover={false}
      >

        <div className="profile-info">

          <div className="profile-item">

            <User size={18} />

            <div>

              <label>Full Name</label>

              <p>{user?.name || "Not Available"}</p>

            </div>

          </div>

          <div className="profile-item">

            <Mail size={18} />

            <div>

              <label>Email Address</label>

              <p>{user?.email || "Not Available"}</p>

            </div>

          </div>

          <div className="profile-item">

            <Shield size={18} />

            <div>

              <label>Role</label>

              <p>Student</p>

            </div>

          </div>

        </div>

      </Card>

      <Card
        title="Account Actions"
        subtitle="Manage your session"
        hover={false}
      >

        <Button
          variant="danger"
          onClick={logout}
        >

          <LogOut size={18} />

          Logout

        </Button>

      </Card>

    </div>
  );
}

export default Profile;