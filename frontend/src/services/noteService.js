import api from "./api";

/*
|--------------------------------------------------------------------------
| Note Service
|--------------------------------------------------------------------------
|
| Handles all Note CRUD operations and related APIs.
|
*/

const noteService = {
  /*
  |--------------------------------------------------------------------------
  | Get All Notes
  |--------------------------------------------------------------------------
  */
  async getAllNotes(params = {}) {
    const response = await api.get("/notes", {
      params,
    });

    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Get Note By ID
  |--------------------------------------------------------------------------
  */
  async getNoteById(noteId) {
    const response = await api.get(`/notes/${noteId}`);

    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Create Note
  |--------------------------------------------------------------------------
  */
  async createNote(noteData) {
    const response = await api.post(
      "/notes",
      noteData
    );

    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Update Note
  |--------------------------------------------------------------------------
  */
  async updateNote(noteId, noteData) {
    const response = await api.put(
      `/notes/${noteId}`,
      noteData
    );

    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Delete Note
  |--------------------------------------------------------------------------
  */
  async deleteNote(noteId) {
    const response = await api.delete(
      `/notes/${noteId}`
    );

    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Search Notes
  |--------------------------------------------------------------------------
  */
  async searchNotes(keyword) {
    const response = await api.get(
      "/notes/search",
      {
        params: {
          q: keyword,
        },
      }
    );

    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Filter Notes By Category
  |--------------------------------------------------------------------------
  */
  async getNotesByCategory(category) {
    const response = await api.get(
      "/notes/category",
      {
        params: {
          category: category,
        },
      }
    );

    return response.data;
  },

  async getCategories() {
    const response = await api.get("/notes/categories");
    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Dashboard Statistics
  |--------------------------------------------------------------------------
  */
  async getDashboardStats() {
    const response = await api.get(
      "/notes/dashboard"
    );

    return response.data;
  },
};

export default noteService;