// import React, { useState, useContext } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { loginUser } from "../../api";
// import {
//   Container,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   Snackbar,
//   Alert,
// } from "@mui/material";
// import { AuthContext } from "../../context/AuthContext";

// function Login() {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "info",
//   });

//   const navigate = useNavigate();
//   const { login, logout } = useContext(AuthContext);

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.username || !form.password) {
//       setSnackbar({
//         open: true,
//         message: "Please enter both username and password",
//         severity: "warning",
//       });
//       return;
//     }

//     try {
//       localStorage.removeItem("accessToken");
//       localStorage.removeItem("refreshToken");
//       logout();

//       const response = await loginUser({
//         username: form.username,
//         password: form.password,
//       });

//       login({
//         name: response.data.name,
//         email: response.data.email,
//         role: response.data.role,
//       });

//       if (response.data.access)
//         localStorage.setItem("accessToken", response.data.access);
//       if (response.data.refresh)
//         localStorage.setItem("refreshToken", response.data.refresh);

//       setSnackbar({
//         open: true,
//         message:
//           response.data.role === "admin"
//             ? `Welcome Admin, ${response.data.name}!`
//             : `Welcome, ${response.data.name}!`,
//         severity: "success",
//       });

//       setTimeout(() => {
//         if (response.data.role === "admin") navigate("/dashboard/admin");
//         else if (response.data.role === "customer") navigate("/dashboard/customer");
//         else navigate("/");
//       }, 1000);
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       setSnackbar({
//         open: true,
//         message: JSON.stringify(err.response?.data) || "Login failed",
//         severity: "error",
//       });
//     }
//   };

//   return (
//     <Container maxWidth="xs">
//       <Paper elevation={4} sx={{ p: 3, mt: 5, borderRadius: 3 }}>
//         <Typography variant="h5" align="center" gutterBottom>
//           🐄 ASN Dairy Farm - Login
//         </Typography>
//         <form onSubmit={handleSubmit}>
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Username"
//             name="username"
//             value={form.username}
//             onChange={handleChange}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Password"
//             name="password"
//             type="password"
//             value={form.password}
//             onChange={handleChange}
//           />
//           <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
//             Login
//           </Button>
//         </form>

//         {/* Extra links */}
//         <Typography align="center" sx={{ mt: 2 }}>
//           Don't have an account? <Link to="/register">Register</Link>
//         </Typography>
//         <Typography align="center" sx={{ mt: 1 }}>
//           <Link to="/forgot-password">Forgot Password?</Link>
//         </Typography>
//         <Typography align="center" sx={{ mt: 1 }}>
//           <Link to="/reset-password">Reset Password</Link>
//         </Typography>
//       </Paper>

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={2000}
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
// }

// export default Login;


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
  Divider,
} from "@mui/material";
import { AuthContext } from "../../context/AuthContext";
import { Google, Facebook } from "@mui/icons-material";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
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
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      logout();

      const response = await loginUser({
        username: form.username,
        password: form.password,
      });

      login({
        name: response.data.name,
        email: response.data.email,
        role: response.data.role,
      });

      if (response.data.access)
        localStorage.setItem("accessToken", response.data.access);
      if (response.data.refresh)
        localStorage.setItem("refreshToken", response.data.refresh);

      setSnackbar({
        open: true,
        message:
          response.data.role === "admin"
            ? `Welcome Admin, ${response.data.name}!`
            : `Welcome, ${response.data.name}!`,
        severity: "success",
      });

      setTimeout(() => {
        if (response.data.role === "admin") navigate("/dashboard/admin");
        else if (response.data.role === "customer") navigate("/dashboard/customer");
        else navigate("/");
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

  // ✅ Redirect to Django allauth Google login
  const handleGoogleLogin = () => {
    window.location.href = "http://127.0.0.1:8000/accounts/google/login/";
  };

  // ✅ Redirect to Django allauth Facebook login
  const handleFacebookLogin = () => {
    window.location.href = "http://127.0.0.1:8000/accounts/facebook/login/";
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

        <Divider sx={{ my: 2 }}>OR</Divider>

        {/* ✅ Social Login Buttons */}
        <Button
          fullWidth
          variant="outlined"
          startIcon={<Google />}
          onClick={handleGoogleLogin}
          sx={{ mb: 1 }}
        >
          Continue with Google
        </Button>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<Facebook />}
          onClick={handleFacebookLogin}
        >
          Continue with Facebook
        </Button>

        {/* Extra links */}
        <Typography align="center" sx={{ mt: 2 }}>
          Don't have an account? <Link to="/register">Register</Link>
        </Typography>
        <Typography align="center" sx={{ mt: 1 }}>
          <Link to="/forgot-password">Forgot Password?</Link>
        </Typography>
        <Typography align="center" sx={{ mt: 1 }}>
          <Link to="/reset-password">Reset Password</Link>
        </Typography>
      </Paper>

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

