import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../api";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import { AuthContext } from "../../context/AuthContext";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    password2: "",
    role: "customer",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success", // "error" | "success" | "warning" | "info"
  });

  const navigate = useNavigate();
  const { logout, login } = useContext(AuthContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.password2) {
      setSnackbar({
        open: true,
        message: "Passwords do not match!",
        severity: "error",
      });
      return;
    }

    try {
      // 1️⃣ Clear old tokens / user
      logout();
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      // 2️⃣ Call API
      const response = await registerUser(form);

      // 3️⃣ Save user info in context
      login({
        username: response.username,
        role: response.role,
        access: response.access,
        refresh: response.refresh,
      });

      // 4️⃣ Save tokens if returned
      if (response.access && response.refresh) {
        localStorage.setItem("accessToken", response.access);
        localStorage.setItem("refreshToken", response.refresh);
      }

      // ✅ Show success message
      setSnackbar({
        open: true,
        message:
          response.role === "admin"
            ? "Admin registered successfully!"
            : "User registered successfully!",
        severity: "success",
      });

      // 5️⃣ Redirect after a small delay so user sees the toast
      setTimeout(() => {
        if (response.role === "customer") navigate("/customer/dashboard");
        else if (response.role === "admin") navigate("/admin/dashboard");
        else navigate("/login");
      }, 1500);
    } catch (err) {
      console.error(err.response?.data);
      setSnackbar({
        open: true,
        message: JSON.stringify(err.response?.data) || "Registration failed",
        severity: "error",
      });
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={4} sx={{ p: 3, mt: 5, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom>
          🐄 ASN Dairy Farm - Register
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            margin="normal"
            label="Username"
            name="username"
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Email"
            name="email"
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Phone"
            name="phone"
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Password"
            name="password"
            type="password"
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Confirm Password"
            name="password2"
            type="password"
            onChange={handleChange}
          />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
            Register
          </Button>
        </form>
        <Typography align="center" sx={{ mt: 2 }}>
          Already have an account? <Link to="/login">Login</Link>
        </Typography>
      </Paper>

      {/* ✅ Snackbar for messages */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default Register;
