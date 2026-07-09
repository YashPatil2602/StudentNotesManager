import api from "./api";

/*
|--------------------------------------------------------------------------
| Authentication Service
|--------------------------------------------------------------------------
|
| All authentication-related API requests are handled here.
|
*/

const authService = {
  /*
  |--------------------------------------------------------------------------
  | Register User
  |--------------------------------------------------------------------------
  */
  async register(userData) {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Login User
  |--------------------------------------------------------------------------
  */
  async login(credentials) {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Get Logged-in User
  |--------------------------------------------------------------------------
  */
  async getProfile() {
    const response = await api.get("/auth/profile");
    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Update Profile
  |--------------------------------------------------------------------------
  */
  async updateProfile(userData) {
    const response = await api.put("/auth/profile", userData);
    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Change Password
  |--------------------------------------------------------------------------
  */
  async changePassword(passwordData) {
    const response = await api.put(
      "/auth/change-password",
      passwordData
    );

    return response.data;
  },

  /*
  |--------------------------------------------------------------------------
  | Logout
  |--------------------------------------------------------------------------
  |
  | Backend logout is optional for JWT.
  | Local logout is handled by AuthContext.
  |
  */

  async logout() {
    return true;
  },
};

export default authService;