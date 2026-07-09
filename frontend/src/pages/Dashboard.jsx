import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  BookOpen,
  Folder,
  Clock,
  PlusCircle,
  Search,
  StickyNote,
} from "lucide-react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Loader from "../components/common/Loader";

import noteService from "../services/noteService";

import "../styles/dashboard.css";


function Dashboard() {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    total_notes: 0,
    categories: 0,
    recent_notes: [],
  });

  const [searchKeyword, setSearchKeyword] = useState("");
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    loadDashboard();

  }, []);


  async function loadDashboard() {

    try {

      setLoading(true);

      const response =
        await noteService.getDashboardStats();

      setDashboard(response);

    } catch (error) {

      console.error(
        "Failed to load dashboard:",
        error
      );

    } finally {

      setLoading(false);

    }

  }


  function handleDashboardSearch(e) {

    e.preventDefault();

    if (!searchKeyword.trim()) {

      navigate("/notes");

      return;

    }

    navigate(
      `/notes?search=${encodeURIComponent(searchKeyword)}`
    );

  }


  if (loading) {

    return <Loader />;

  }


  return (

    <div className="dashboard-page">


      <div className="dashboard-header">

        <div>

          <h1>
            Dashboard
          </h1>

          <p>
            Welcome to your Student Notes Manager.
          </p>

        </div>


        <Link to="/notes/new">

          <Button>

            <PlusCircle size={18} />

            Add Note

          </Button>

        </Link>

      </div>


      <form
        className="dashboard-search"
        onSubmit={handleDashboardSearch}
      >

        <div className="dashboard-search-box">

          <Search
            size={18}
            className="dashboard-search-icon"
          />

          <input
            type="text"
            placeholder="Search your notes..."
            value={searchKeyword}
            onChange={(e) =>
              setSearchKeyword(e.target.value)
            }
          />

        </div>


        <Button type="submit">
          Search
        </Button>

      </form>


      <div className="dashboard-stats">

        <Card hover={false}>

          <div className="dashboard-stat-card">

            <div className="stat-icon blue">

              <StickyNote size={26} />

            </div>

            <div>

              <h3>
                {dashboard.total_notes}
              </h3>

              <p>
                Total Notes
              </p>

            </div>

          </div>

        </Card>


        <Card hover={false}>

          <div className="dashboard-stat-card">

            <div className="stat-icon green">

              <Folder size={26} />

            </div>

            <div>

              <h3>
                {dashboard.categories}
              </h3>

              <p>
                Categories
              </p>

            </div>

          </div>

        </Card>


        <Card hover={false}>

          <div className="dashboard-stat-card">

            <div className="stat-icon orange">

              <Clock size={26} />

            </div>

            <div>

              <h3>
                {dashboard.recent_notes?.length || 0}
              </h3>

              <p>
                Recent Notes
              </p>

            </div>

          </div>

        </Card>

      </div>


      <Card
        title="Recent Notes"
        subtitle="Your latest study notes"
        hover={false}
      >

        {
          dashboard.recent_notes &&
          dashboard.recent_notes.length > 0 ? (

            <div className="recent-notes-list">

              {
                dashboard.recent_notes.map((note) => (

                  <Link
                    to={`/notes/${note.id}/edit`}
                    key={note.id}
                    className="recent-note-item"
                  >

                    <div className="recent-note-icon">

                      <BookOpen size={18} />

                    </div>


                    <div>

                      <h4>
                        {note.title}
                      </h4>

                      <p>
                        {note.category || "General"}
                      </p>

                    </div>


                    <span>

                      {
                        note.created_at
                          ? new Date(note.created_at)
                              .toLocaleDateString()
                          : ""
                      }

                    </span>

                  </Link>

                ))
              }

            </div>

          ) : (

            <p className="no-recent-notes">
              No recent notes found.
            </p>

          )
        }

      </Card>


    </div>

  );

}


export default Dashboard;