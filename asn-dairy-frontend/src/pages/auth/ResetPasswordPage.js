// import React, { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { TextField, Button, Paper, Typography, Snackbar, Alert, Container } from "@mui/material";
// import axios from "axios";

// const ResetPassword = () => {
//   const { uidb64, token } = useParams();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ password: "", password2: "" });
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.password || !form.password2) {
//       setSnackbar({ open: true, message: "Both password fields are required", severity: "warning" });
//       return;
//     }
//     if (form.password !== form.password2) {
//       setSnackbar({ open: true, message: "Passwords do not match", severity: "error" });
//       return;
//     }

//     try {
//       const res = await axios.post(
//         `http://localhost:8000/api/auth/reset-password/${uidb64}/${token}/`,
//         form
//       );
//       setSnackbar({ open: true, message: res.data.message, severity: "success" });

//       // Redirect to login after 2 sec
//       setTimeout(() => navigate("/login"), 2000);
//     } catch (err) {
//       setSnackbar({
//         open: true,
//         message: err.response?.data?.error || "Reset failed",
//         severity: "error",
//       });
//     }
//   };

//   return (
//     <Container maxWidth="xs">
//       <Paper elevation={4} sx={{ p: 3, mt: 5, borderRadius: 3 }}>
//         <Typography variant="h5" align="center" gutterBottom>
//           Reset Password
//         </Typography>
//         <form onSubmit={handleSubmit}>
//           <TextField
//             fullWidth
//             margin="normal"
//             label="New Password"
//             name="password"
//             type="password"
//             value={form.password}
//             onChange={handleChange}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Confirm Password"
//             name="password2"
//             type="password"
//             value={form.password2}
//             onChange={handleChange}
//           />
//           <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
//             Reset Password
//           </Button>
//         </form>
//       </Paper>

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={3000}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//       >
//         <Alert
//           severity={snackbar.severity}
//           onClose={() => setSnackbar({ ...snackbar, open: false })}
//           sx={{ width: "100%" }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

// export default ResetPassword;


// import React, { useState } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";

// const ResetPasswordPage = () => {
//   const { uidb64, token } = useParams();
//   const navigate = useNavigate();

//   const [password, setPassword] = useState("");
//   const [password2, setPassword2] = useState("");
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const [validationErrors, setValidationErrors] = useState([]);

//   // Password strength checker
//   const validatePassword = (pwd) => {
//     const errors = [];
//     if (pwd.length < 8) errors.push("At least 8 characters");
//     if (!/[A-Z]/.test(pwd)) errors.push("At least one uppercase letter");
//     if (!/[a-z]/.test(pwd)) errors.push("At least one lowercase letter");
//     if (!/[0-9]/.test(pwd)) errors.push("At least one number");
//     if (!/[!@#$%^&*(),.?\":{}|<>]/.test(pwd)) errors.push("At least one special character");

//     setValidationErrors(errors);
//     return errors.length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     setError("");

//     if (password !== password2) {
//       setError("Passwords do not match");
//       return;
//     }

//     if (!validatePassword(password)) {
//       setError("Password does not meet strength requirements.");
//       return;
//     }

//     try {
//       const res = await axios.post(
//         `http://localhost:8000/api/auth/reset-password/${uidb64}/${token}/`,
//         { password, password2 }
//       );
//       setMessage(res.data.message);

//       // redirect to login after 2s
//       setTimeout(() => navigate("/login"), 2000);
//     } catch (err) {
//       setError(err.response?.data?.error || "Something went wrong!");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-lg p-6 rounded-lg w-96"
//       >
//         <h2 className="text-2xl font-bold mb-4">Reset Password</h2>

//         <input
//           type="password"
//           placeholder="New password"
//           className="border p-2 w-full rounded mb-2"
//           value={password}
//           onChange={(e) => {
//             setPassword(e.target.value);
//             validatePassword(e.target.value);
//           }}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Confirm new password"
//           className="border p-2 w-full rounded mb-4"
//           value={password2}
//           onChange={(e) => setPassword2(e.target.value)}
//           required
//         />

//         {/* Password strength feedback */}
//         {validationErrors.length > 0 && (
//           <ul className="text-sm text-red-600 mb-4">
//             {validationErrors.map((err, idx) => (
//               <li key={idx}>❌ {err}</li>
//             ))}
//           </ul>
//         )}
//         {validationErrors.length === 0 && password && (
//           <p className="text-green-600 text-sm mb-4">✅ Strong password</p>
//         )}

//         <button
//           type="submit"
//           className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
//         >
//           Reset Password
//         </button>

//         {message && <p className="text-green-600 mt-4">{message}</p>}
//         {error && <p className="text-red-600 mt-4">{error}</p>}
//       </form>
//     </div>
//   );
// };

// export default ResetPasswordPage;



import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const ResetPassword = () => {
  const { resetPassword } = useContext(AuthContext);
  const { uid, token } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await resetPassword(uid, token, { password: formData.password });
      setMessage("Password reset successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError("Invalid or expired link. Please try again.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {message && <p className="text-green-500 text-sm mb-4">{message}</p>}

        <input
          type="password"
          name="password"
          placeholder="New Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm New Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
