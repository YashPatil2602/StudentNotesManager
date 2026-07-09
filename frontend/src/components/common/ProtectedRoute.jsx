import React from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import Loader from "./Loader";

function ProtectedRoute({ children }) {
  const {
    loading,
    isAuthenticated,
  } = useAuth();

  // Wait until authentication state is restored
  if (loading) {
    return <Loader />;
  }

  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // Render protected content
  return children;
}

export default ProtectedRoute;