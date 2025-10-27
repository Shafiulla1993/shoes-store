import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/api", // adjust port if your backend uses 5001
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default api;
