import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  GraduationCap,
} from "lucide-react";

import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import authService from "../services/authService";

import "../styles/auth.css";

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await authService.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-left">

        <div className="brand">

          <GraduationCap size={70} />

          <h1>Create Account</h1>

          <p>
            Join Student Notes Manager
            and organize your study
            materials efficiently.
          </p>

        </div>

      </div>

      <div className="auth-right">

        <Card
          title="Register"
          subtitle="Create your account"
          hover={false}
        >

          <form onSubmit={handleSubmit}>

            <Input
              label="Full Name"
              name="name"
              icon={<User size={18} />}
              value={formData.name}
              onChange={handleChange}
              required
            />

            <Input
              label="Email"
              name="email"
              type="email"
              icon={<Mail size={18} />}
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Input
              label="Password"
              name="password"
              type="password"
              icon={<Lock size={18} />}
              value={formData.password}
              onChange={handleChange}
              required
            />

            <Input
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              icon={<Lock size={18} />}
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <Button
              type="submit"
              fullWidth
              loading={loading}
            >
              Create Account
            </Button>

          </form>

          <div className="auth-footer">

            Already have an account?

            <Link to="/login">
              Login
            </Link>

          </div>

        </Card>

      </div>

    </div>
  );
}

export default Register;