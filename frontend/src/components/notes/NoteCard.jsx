import React from "react";
import {
  Calendar,
  Tag,
  Edit,
  Trash2,
} from "lucide-react";

import { Link } from "react-router-dom";
import Card from "../ui/Card";
import Button from "../ui/Button";

function NoteCard({
  note,
  onDelete,
}) {
  return (
    <Card hover>

      <div className="note-card">

        <div className="note-header">

          <h3>{note.title}</h3>

          <span className="note-category">

            <Tag size={14} />

            {note.category}

          </span>

        </div>

        <p className="note-description">

          {note.description}

        </p>

        <div className="note-footer">

          <div className="note-date">

            <Calendar size={15} />

            <span>{note.updatedAt}</span>

          </div>

          <div className="note-actions">

            <Link to={`/notes/edit/${note.id}`}>

              <Button
                size="sm"
                variant="secondary"
              >
                <Edit size={15} />

                Edit

              </Button>

            </Link>

            <Button
              size="sm"
              variant="danger"
              onClick={() => onDelete?.(note.id)}
            >
              <Trash2 size={16} />

              Delete

            </Button>

          </div>

        </div>

      </div>

    </Card>
  );
}

export default NoteCard;