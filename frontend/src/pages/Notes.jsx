import React, { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useSearchParams,
} from "react-router-dom";

import { PlusCircle } from "lucide-react";

import SearchBar from "../components/notes/SearchBar";
import CategoryFilter from "../components/notes/CategoryFilter";
import NoteCard from "../components/notes/NoteCard";

import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import Loader from "../components/common/Loader";

import noteService from "../services/noteService";

import "../styles/notes.css";


function Notes() {

  const location = useLocation();

  const [searchParams] = useSearchParams();


  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [categories, setCategories] = useState(["All"]);

  const [notes, setNotes] = useState([]);

  const [loading, setLoading] = useState(true);



  useEffect(() => {

    const querySearch =
      searchParams.get("search") || "";


    loadCategories();


    if (querySearch) {

      setSearch(querySearch);

      handleSearch(querySearch);

    } else {

      loadNotes();

    }

  }, [location.key]);



  async function loadNotes() {

    try {

      setLoading(true);


      const response =
        await noteService.getAllNotes();


      setNotes(response);


    } catch (error) {

      console.error(
        "Failed to load notes:",
        error
      );


    } finally {

      setLoading(false);

    }

  }



  async function loadCategories() {

    try {

      const response =
        await noteService.getCategories();


      const uniqueCategories = [
        "All",
        ...new Set(response),
      ];


      setCategories(uniqueCategories);


    } catch (error) {

      console.error(
        "Failed to load categories:",
        error
      );

    }

  }



  async function handleSearch(value) {

    setSearch(value);


    try {

      setLoading(true);


      if (!value.trim()) {

        if (category === "All") {

          const response =
            await noteService.getAllNotes();


          setNotes(response);


        } else {

          const response =
            await noteService.getNotesByCategory(category);


          setNotes(response);

        }


        return;

      }


      const response =
        await noteService.searchNotes(value);


      let searchedNotes = response;


      if (category !== "All") {

        searchedNotes =
          searchedNotes.filter(
            (note) =>
              note.category &&
              note.category.trim().toLowerCase() ===
                category.trim().toLowerCase()
          );

      }


      setNotes(searchedNotes);


    } catch (error) {

      console.error(
        "Search failed:",
        error
      );


    } finally {

      setLoading(false);

    }

  }



  async function handleCategoryChange(value) {

    setCategory(value);


    try {

      setLoading(true);


      let response;


      if (value === "All") {

        response =
          await noteService.getAllNotes();


      } else {

        response =
          await noteService.getNotesByCategory(value);

      }


      if (search.trim()) {

        response = response.filter(
          (note) =>
            note.title
              ?.toLowerCase()
              .includes(search.toLowerCase()) ||
            note.description
              ?.toLowerCase()
              .includes(search.toLowerCase()) ||
            note.category
              ?.toLowerCase()
              .includes(search.toLowerCase())
        );

      }


      setNotes(response);


    } catch (error) {

      console.error(
        "Category filter failed:",
        error
      );


    } finally {

      setLoading(false);

    }

  }



  if (loading) {

    return <Loader />;

  }



  return (

    <div className="notes-page">


      <div className="notes-header">


        <div>

          <h1>
            My Notes
          </h1>


          <p>
            Manage your study notes.
          </p>

        </div>



        <Link to="/notes/new">


          <Button>

            <PlusCircle size={18} />

            Add Note

          </Button>


        </Link>


      </div>



      <div className="notes-toolbar">


        <SearchBar
          value={search}
          onChange={(e) =>
            handleSearch(e.target.value)
          }
        />



        <CategoryFilter
          categories={categories}
          value={category}
          onChange={(e) =>
            handleCategoryChange(e.target.value)
          }
        />


      </div>



      {
        notes.length === 0 ? (

          <EmptyState
            title="No Notes Found"
            description="Try changing your search or add a new note."
          />

        ) : (

          <div className="notes-grid">


            {
              notes.map((note) => (


                <NoteCard
                  key={note.id}
                  note={note}
                  onDelete={async (id) => {

                    const confirmDelete =
                      window.confirm(
                        "Are you sure you want to delete this note?"
                      );


                    if (!confirmDelete) return;


                    try {

                      await noteService.deleteNote(id);


                      setNotes((prev) =>
                        prev.filter(
                          (note) => note.id !== id
                        )
                      );


                      loadCategories();


                    } catch (error) {

                      alert(
                        error?.response?.data?.message ||
                        "Failed to delete note"
                      );

                    }

                  }}
                />


              ))
            }


          </div>

        )
      }


    </div>

  );

}


export default Notes;