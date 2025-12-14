import axios from "axios";

const api = axios.create({
 baseURL: "https://sweet-shop-management-system-i0lt.onrender.com/api", // backend URL
});

// Attach JWT token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
