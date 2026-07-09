import axios from "axios";

/*
|--------------------------------------------------------------------------
| Base API Configuration
|--------------------------------------------------------------------------
|
| During development:
| Flask  -> http://127.0.0.1:5000/api
|
| During production:
| Replace with your deployed backend URL.
|
*/

const api = axios.create({
  baseURL: "http://127.0.0.1:5001/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/*
|--------------------------------------------------------------------------
| Request Interceptor
|--------------------------------------------------------------------------
|
| Automatically attaches JWT token.
|
*/

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("snm_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/*
|--------------------------------------------------------------------------
| Response Interceptor
|--------------------------------------------------------------------------
|
| Handles expired tokens globally.
|
*/

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("snm_user");
      localStorage.removeItem("snm_token");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;