import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/auth/", // 🔗 Your Django backend URL
});

// 👉 Add access token for authenticated requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerUser = (data) => API.post("/register/", data);
export const loginUser = (data) => API.post("/login/", data);
export const logoutUser = (data) => API.post("/logout/", data);
