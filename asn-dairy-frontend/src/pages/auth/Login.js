import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../../api";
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

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info", // success | error | warning | info
  });

  const navigate = useNavigate();
  const { login, logout } = useContext(AuthContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username || !form.password) {
      setSnackbar({
        open: true,
        message: "Please enter both username and password",
        severity: "warning",
      });
      return;
    }

    try {
      // 1️⃣ Clear old tokens and logout
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      logout();

      // 2️⃣ API call
      const response = await loginUser({
        username: form.username,
        password: form.password,
      });

      // 3️⃣ Update context with API data
      login({
        name: response.data.name,
        email: response.data.email,
        role: response.data.role, // optional
      });

      // 4️⃣ Save tokens if API returns them
      if (response.data.access) localStorage.setItem("accessToken", response.data.access);
      if (response.data.refresh) localStorage.setItem("refreshToken", response.data.refresh);

      // 5️⃣ Show welcome Snackbar
      setSnackbar({
        open: true,
        message:
          response.data.role === "admin"
            ? `Welcome Admin, ${response.data.name}!`
            : `Welcome, ${response.data.name}!`,
        severity: "success",
      });

      // 6️⃣ Redirect based on role
      setTimeout(() => {
        if (response.data.role === "admin") navigate("/dashboard/admin");
        else if (response.data.role === "customer") navigate("/dashboard/customer");
        else navigate("/"); // fallback
      }, 1000);
    } catch (err) {
      console.error(err.response?.data || err.message);
      setSnackbar({
        open: true,
        message: JSON.stringify(err.response?.data) || "Login failed",
        severity: "error",
      });
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={4} sx={{ p: 3, mt: 5, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom>
          🐄 ASN Dairy Farm - Login
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            margin="normal"
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
            Login
          </Button>
        </form>
        <Typography align="center" sx={{ mt: 2 }}>
          Don't have an account? <Link to="/register">Register</Link>
        </Typography>
      </Paper>

      {/* Snackbar for messages */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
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

export default Login;
