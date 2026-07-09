import React from "react";

function Card({
  title,
  subtitle,
  children,
  footer,
  icon,
  action,
  className = "",
  hover = true,
}) {
  return (
    <div
      className={`card ${hover ? "card-hover" : ""} ${className}`}
    >
      {(title || subtitle || icon || action) && (
        <div className="card-header">

          <div className="card-header-left">

            {icon && (
              <div className="card-icon">
                {icon}
              </div>
            )}

            <div>

              {title && (
                <h3 className="card-title">
                  {title}
                </h3>
              )}

              {subtitle && (
                <p className="card-subtitle">
                  {subtitle}
                </p>
              )}

            </div>

          </div>

          {action && (
            <div className="card-action">
              {action}
            </div>
          )}

        </div>
      )}

      <div className="card-body">
        {children}
      </div>

      {footer && (
        <div className="card-footer">
          {footer}
        </div>
      )}

    </div>
  );
}

export default Card;