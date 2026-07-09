import React from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Home
} from "lucide-react";

import Button from "../components/ui/Button";

function NotFound() {
  return (
    <div className="not-found-page">

      <div className="not-found-card">

        <AlertTriangle
          size={80}
          className="not-found-icon"
        />

        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          The page you are looking for
          doesn't exist or has been moved.
        </p>

        <Link to="/dashboard">

          <Button>

            <Home size={18} />

            Back to Dashboard

          </Button>

        </Link>

      </div>

    </div>
  );
}

export default NotFound;