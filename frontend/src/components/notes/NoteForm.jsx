import React, { useState, useEffect } from "react";

import Input from "../ui/Input";
import Button from "../ui/Button";

function NoteForm({
  initialData ,
  onSubmit,
  loading = false,
}) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
  });

  useEffect(() => {

  if (initialData) {

    setFormData({
      title: initialData.title || "",
      category: initialData.category || "",
      description: initialData.description || "",
    });

  }

}, [
  initialData?.id
]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(formData);
  };

  return (
    <form
      className="note-form"
      onSubmit={handleSubmit}
    >

      <Input
        label="Title"
        name="title"
        placeholder="Enter note title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <Input
        label="Category"
        name="category"
        placeholder="Example: React"
        value={formData.category}
        onChange={handleChange}
        required
      />

      <div className="form-group">

        <label className="form-label">
          Description
          <span className="required">*</span>
        </label>

        <textarea
          className="form-textarea"
          name="description"
          rows="8"
          placeholder="Write your note..."
          value={formData.description}
          onChange={handleChange}
          required
        />

      </div>

      <Button
        type="submit"
        loading={loading}
        fullWidth
      >
        Save Note
      </Button>

    </form>
  );
}

export default NoteForm;