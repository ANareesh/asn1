// import React, { useState } from "react";
// import { TextField, Button, Paper, Typography, Snackbar, Alert, Container } from "@mui/material";
// import axios from "axios";

// const ForgotPassword = () => {
//   const [email, setEmail] = useState("");
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!email) {
//       setSnackbar({ open: true, message: "Email is required", severity: "warning" });
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:8000/api/auth/forgot-password/", { email });
//       setSnackbar({ open: true, message: res.data.message, severity: "success" });
//     } catch (err) {
//       setSnackbar({
//         open: true,
//         message: err.response?.data?.error || "Something went wrong",
//         severity: "error",
//       });
//     }
//   };

//   return (
//     <Container maxWidth="xs">
//       <Paper elevation={4} sx={{ p: 3, mt: 5, borderRadius: 3 }}>
//         <Typography variant="h5" align="center" gutterBottom>
//           Forgot Password
//         </Typography>
//         <form onSubmit={handleSubmit}>
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Email Address"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
//             Send Reset Link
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

// export default ForgotPassword;


import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const ForgotPassword = () => {
  const { forgotPassword } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await forgotPassword({ email });
      setMessage("If this email exists, a reset link has been sent.");
    } catch (err) {
      setError("Error sending reset link.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {message && <p className="text-green-500 text-sm mb-4">{message}</p>}

        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Send Reset Link
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
