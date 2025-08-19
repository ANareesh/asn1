// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://127.0.0.1:8000/api/auth/", // 🔗 Your Django backend URL
// });

// // 👉 Add access token for authenticated requests
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("access");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export const registerUser = (data) => API.post("/register/", data);
// export const loginUser = (data) => API.post("/login/", data);
// export const logoutUser = (data) => API.post("/logout/", data);


// // src/api.js
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://127.0.0.1:8000/api/auth/",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // ✅ Attach token to every request
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("access");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // ✅ Auto-refresh expired access tokens
// API.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;
//       try {
//         const refresh = localStorage.getItem("refresh");
//         if (refresh) {
//           const res = await axios.post(
//             "http://127.0.0.1:8000/api/auth/token/refresh/",
//             { refresh }
//           );
//           const newAccess = res.data.access;

//           // Save new access token
//           localStorage.setItem("access", newAccess);

//           // Update headers + retry
//           API.defaults.headers.Authorization = `Bearer ${newAccess}`;
//           originalRequest.headers.Authorization = `Bearer ${newAccess}`;
//           return API(originalRequest);
//         }
//       } catch (err) {
//         console.error("Refresh token expired, logging out…");
//         localStorage.removeItem("access");
//         localStorage.removeItem("refresh");
//         window.location.href = "/login";
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// // ✅ Auth endpoints
// export const registerUser = (data) => API.post("register/", data);
// export const loginUser = (data) => API.post("login/", data);
// export const logoutUser = () => API.post("logout/");

// // ✅ Forgot password / Reset password
// export const forgotPassword = (data) => API.post("forgot-password/", data);
// export const resetPassword = (uid, token, data) =>
//   API.post(`reset-password/${uid}/${token}/`, data);

// // ✅ Example secured endpoint
// export const fetchUserProfile = () => API.get("profile/");

// export default API;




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
