import React, { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import Card from "../components/ui/Card";
import Loader from "../components/common/Loader";
import NoteForm from "../components/notes/NoteForm";

import noteService from "../services/noteService";

import "../styles/notes.css";


function EditNote() {

  const { id } = useParams();

  const navigate = useNavigate();


  const [note, setNote] = useState(null);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);



  useEffect(() => {

    loadNote();

  }, [id]);



  async function loadNote() {

    try {

      setLoading(true);


      const response =
        await noteService.getNoteById(id);


      setNote(response);


    } catch (error) {

      alert(
        error?.response?.data?.message ||
        "Unable to load note."
      );


      navigate("/notes");


    } finally {

      setLoading(false);

    }

  }



  async function handleSubmit(formData) {

    try {

      setSaving(true);


      await noteService.updateNote(
        id,
        formData
      );


      alert(
        "Note updated successfully."
      );


      navigate(
        "/notes",
        {
          state: {
            refreshCategories: true,
          },
        }
      );


    } catch (error) {

      alert(
        error?.response?.data?.message ||
        "Unable to update note."
      );


    } finally {

      setSaving(false);

    }

  }



  if (loading) {

    return <Loader />;

  }



  if (!note) {

    return null;

  }



  return (

    <div className="page-wrapper">


      <Card
        title="Edit Note"
        subtitle="Update your existing note"
        hover={false}
      >


        <NoteForm
          initialData={note}
          loading={saving}
          onSubmit={handleSubmit}
        />


      </Card>


    </div>

  );

}


export default EditNote;