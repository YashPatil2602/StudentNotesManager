import React from "react";
import { FileText } from "lucide-react";
import Button from "./Button";

function EmptyState({
  icon = <FileText size={70} />,
  title = "Nothing Here",
  description = "There is no data available.",
  buttonText,
  onButtonClick,
}) {
  return (
    <div className="empty-state">

      <div className="empty-icon">
        {icon}
      </div>

      <h2 className="empty-title">
        {title}
      </h2>

      <p className="empty-description">
        {description}
      </p>

      {buttonText && (
        <Button onClick={onButtonClick}>
          {buttonText}
        </Button>
      )}

    </div>
  );
}

export default EmptyState;