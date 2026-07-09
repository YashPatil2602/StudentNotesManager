import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Card from "../components/ui/Card";
import NoteForm from "../components/notes/NoteForm";

import noteService from "../services/noteService";
import "../styles/notes.css";

function AddNote() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);

      await noteService.createNote(formData);

      alert("Note created successfully.");

      navigate("/notes");
    } catch (error) {
      alert(
        error?.response?.data?.message ||
        "Failed to create note."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">

      <Card
        title="Add New Note"
        subtitle="Create a new study note"
        hover={false}
      >
        <NoteForm
          onSubmit={handleSubmit}
          loading={loading}
        />
      </Card>

    </div>
  );
}

export default AddNote;