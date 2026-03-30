import axios from "axios";

/* ENV URL */
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

/* REQUEST INTERCEPTOR */
api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("token");
      const userInfo = localStorage.getItem("userInfo");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else if (userInfo) {
        const parsedUser = JSON.parse(userInfo);
        if (parsedUser?.token) {
          config.headers.Authorization = `Bearer ${parsedUser.token}`;
        }
      }
    } catch (err) {
      console.error("Token parse error:", err);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* RESPONSE INTERCEPTOR */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error.message ||
      "Something went wrong";

    return Promise.reject({
      ...error,
      message,
    });
  }
);

export default api;