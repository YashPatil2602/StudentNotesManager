import React from "react";

function Loader({
  fullScreen = true,
  message = "Loading..."
}) {
  return (
    <div
      className={
        fullScreen
          ? "loader-screen"
          : "loader-inline"
      }
    >
      <div className="loader-container">

        <div className="loader-spinner"></div>

        <h2 className="loader-title">
          Student Notes Manager
        </h2>

        <p className="loader-text">
          {message}
        </p>

      </div>
    </div>
  );
}

export default Loader;