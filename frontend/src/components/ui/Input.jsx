import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function Input({
  label,
  type = "text",
  name,
  value,
  placeholder,
  onChange,
  onBlur,
  error = "",
  icon = null,
  required = false,
  disabled = false,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password"
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <div className="input-group">

      {label && (
        <label className="input-label">
          {label}

          {required && (
            <span className="required">*</span>
          )}
        </label>
      )}

      <div className={`input-wrapper ${error ? "input-error" : ""}`}>

        {icon && (
          <span className="input-icon">
            {icon}
          </span>
        )}

        <input
          className="input-field"
          type={inputType}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          autoComplete="off"
        />

        {type === "password" && (
          <button
            type="button"
            className="password-toggle"
            onClick={() =>
              setShowPassword(!showPassword)
            }
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        )}

      </div>

      {error && (
        <small className="input-message">
          {error}
        </small>
      )}

    </div>
  );
}

export default Input;