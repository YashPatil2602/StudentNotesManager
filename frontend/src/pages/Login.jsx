import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, GraduationCap } from "lucide-react";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

import { useAuth } from "../hooks/useAuth";
import authService from "../services/authService";

import "../styles/auth.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await authService.login(formData);

      login(
          response.user,
          response.token
        );

      navigate("/dashboard");
    } catch (error) {
      alert(
        error?.response?.data?.message ||
        "Login failed"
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

          <h1>Student Notes Manager</h1>

          <p>
            Organize your academic notes
            securely and efficiently.
          </p>

        </div>

      </div>

      <div className="auth-right">

        <Card
          title="Welcome Back"
          subtitle="Login to continue"
          hover={false}
        >

          <form onSubmit={handleSubmit}>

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

            <Button
              type="submit"
              fullWidth
              loading={loading}
            >
              Login
            </Button>

          </form>

          <div className="auth-footer">

            Don't have an account?

            <Link to="/register">
              Register
            </Link>

          </div>

        </Card>

      </div>

    </div>
  );
}

export default Login;