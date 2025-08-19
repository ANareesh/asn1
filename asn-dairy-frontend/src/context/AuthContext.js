// // import { createContext, useState, useEffect } from "react";

// // export const AuthContext = createContext();

// // export const AuthProvider = ({ children }) => {
// //   const [user, setUser] = useState(
// //     JSON.parse(localStorage.getItem("user")) || null
// //   );

// //   const login = (data) => {
// //     setUser(data);
// //     localStorage.setItem("user", JSON.stringify(data));
// //   };

// //   const logout = () => {
// //     setUser(null);
// //     localStorage.removeItem("user");
// //   };

// //   return (
// //     <AuthContext.Provider value={{ user, login, logout }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };


// import { createContext, useState } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   // Load user + tokens from localStorage if available
//   const [user, setUser] = useState(
//     JSON.parse(localStorage.getItem("user")) || null
//   );

//   // Login function
//   const login = (data) => {
//     setUser(data);

//     // Save user and tokens in localStorage
//     localStorage.setItem("user", JSON.stringify(data));
//     localStorage.setItem("accessToken", data.access);
//     localStorage.setItem("refreshToken", data.refresh);
//   };

//   // Logout function
//   const logout = () => {
//     // Clear user and tokens
//     setUser(null);
//     localStorage.removeItem("user");
//     localStorage.removeItem("accessToken");
//     localStorage.removeItem("refreshToken");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // src/context/AuthContext.js
// import { createContext, useState } from "react";
// import { loginUser, registerUser, logoutUser } from "../api";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(
//     JSON.parse(localStorage.getItem("user")) || null
//   );

//   // 🔹 Login
//   const login = async (credentials) => {
//     const response = await loginUser(credentials);
//     const data = response.data;

//     // Save tokens
//     localStorage.setItem("accessToken", data.access);
//     localStorage.setItem("refreshToken", data.refresh);

//     // Save user
//     const userData = {
//       username: data.username,
//       email: data.email,
//       role: data.role,
//     };
//     setUser(userData);
//     localStorage.setItem("user", JSON.stringify(userData));

//     return data;
//   };

//   // 🔹 Register
//   const register = async (form) => {
//     const response = await registerUser(form);
//     const data = response.data;

//     if (data.access && data.refresh) {
//       localStorage.setItem("accessToken", data.access);
//       localStorage.setItem("refreshToken", data.refresh);
//     }

//     const userData = {
//       username: data.username,
//       email: data.email,
//       role: data.role,
//     };
//     setUser(userData);
//     localStorage.setItem("user", JSON.stringify(userData));

//     return data;
//   };

//   // 🔹 Logout
//   const logout = async () => {
//     try {
//       await logoutUser(); // call backend
//     } catch (err) {
//       console.warn("Logout request failed:", err.message);
//     }

//     setUser(null);
//     localStorage.removeItem("user");
//     localStorage.removeItem("accessToken");
//     localStorage.removeItem("refreshToken");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, register, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// // src/context/AuthContext.js
// import React, { createContext, useState, useEffect } from "react";
// import {
//   loginUser,
//   logoutUser,
//   registerUser,
//   fetchUserProfile,
// } from "../api";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Load user profile if token exists
//   useEffect(() => {
//     const init = async () => {
//       const access = localStorage.getItem("accessToken");
//       if (access) {
//         try {
//           const res = await fetchUserProfile();
//           setUser(res.data);
//         } catch (err) {
//           console.warn("Auto-login failed:", err);
//           setUser(null);
//           localStorage.removeItem("accessToken");
//           localStorage.removeItem("refreshToken");
//         }
//       }
//       setLoading(false);
//     };
//     init();
//   }, []);

//   // Login
//   const login = async (credentials) => {
//     const res = await loginUser(credentials);

//     if (res.data.access) localStorage.setItem("accessToken", res.data.access);
//     if (res.data.refresh) localStorage.setItem("refreshToken", res.data.refresh);

//     const newUser = {
//       username: res.data.username,
//       email: res.data.email,
//       role: res.data.role,
//     };
//     setUser(newUser);

//     return newUser; // let component decide redirect
//   };

//   // Register
//   const register = async (formData) => {
//     const res = await registerUser(formData);

//     if (res.data.access) localStorage.setItem("accessToken", res.data.access);
//     if (res.data.refresh) localStorage.setItem("refreshToken", res.data.refresh);

//     const newUser = {
//       username: res.data.username,
//       email: res.data.email,
//       role: res.data.role,
//     };
//     setUser(newUser);

//     return newUser;
//   };

//   // Logout
//   const logout = async () => {
//     try {
//       await logoutUser();
//     } catch (err) {
//       console.warn("Logout API failed, clearing local anyway");
//     }
//     localStorage.removeItem("accessToken");
//     localStorage.removeItem("refreshToken");
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         isAuthenticated: !!user,
//         loading,
//         login,
//         logout,
//         register,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };





import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Load user + tokens from localStorage if available
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  // Login function
  const login = (data) => {
    setUser(data);

    // Save user and tokens in localStorage
    localStorage.setItem("user", JSON.stringify(data));
    localStorage.setItem("accessToken", data.access);
    localStorage.setItem("refreshToken", data.refresh);
  };

  // Logout function
  const logout = () => {
    // Clear user and tokens
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};