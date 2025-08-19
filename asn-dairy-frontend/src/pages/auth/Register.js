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
  Divider,
  Box,
} from "@mui/material";
import { AuthContext } from "../../context/AuthContext";
import zxcvbn from "zxcvbn";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    password2: "",
    role: "customer",
  });

  const [strength, setStrength] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const navigate = useNavigate();
  const { logout, login } = useContext(AuthContext);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "password") {
      const evaluation = zxcvbn(value);
      setStrength(evaluation.score); // score ranges 0–4
    }
  };

  const getStrengthLabel = () => {
    switch (strength) {
      case 0:
      case 1:
        return { text: "Weak", color: "red" };
      case 2:
        return { text: "Fair", color: "orange" };
      case 3:
        return { text: "Good", color: "blue" };
      case 4:
        return { text: "Strong", color: "green" };
      default:
        return { text: "", color: "" };
    }
  };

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
      logout();
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      const response = await registerUser(form);

      login({
        username: response.username,
        role: response.role,
        access: response.access,
        refresh: response.refresh,
      });

      if (response.access && response.refresh) {
        localStorage.setItem("accessToken", response.access);
        localStorage.setItem("refreshToken", response.refresh);
      }

      setSnackbar({
        open: true,
        message:
          response.role === "admin"
            ? "Admin registered successfully!"
            : "User registered successfully!",
        severity: "success",
      });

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

  const { text, color } = getStrengthLabel();

  const isFormValid =
    strength >= 3 && form.password === form.password2 && form.password !== "";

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
          {/* ✅ Password Strength Meter */}
          {text && (
            <Typography
              variant="body2"
              sx={{ color: color, fontWeight: "bold", mt: 0.5 }}
            >
              Password strength: {text}
            </Typography>
          )}
          <TextField
            fullWidth
            margin="normal"
            label="Confirm Password"
            name="password2"
            type="password"
            onChange={handleChange}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 2 }}
            disabled={!isFormValid} // 🔒 Disable if weak password or mismatch
          >
            Register
          </Button>
        </form>

        {/* Divider for Social Options */}
        <Divider sx={{ my: 3 }}>Or</Divider>

        {/* ✅ Google & Facebook Signup */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Button
            fullWidth
            variant="outlined"
            color="error"
            onClick={() =>
              (window.location.href =
                "http://localhost:8000/accounts/google/login/")
            }
          >
            Continue with Google
          </Button>
          <Button
            fullWidth
            variant="outlined"
            color="primary"
            onClick={() =>
              (window.location.href =
                "http://localhost:8000/accounts/facebook/login/")
            }
          >
            Continue with Facebook
          </Button>
        </Box>

        <Typography align="center" sx={{ mt: 2 }}>
          Already have an account? <Link to="/login">Login</Link>
        </Typography>
      </Paper>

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





// import React, { useState, useContext } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { registerUser } from "../../api";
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
// import zxcvbn from "zxcvbn";

// function Register() {
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     phone: "",
//     password: "",
//     password2: "",
//     role: "customer",
//   });

//   const [strength, setStrength] = useState(null);
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   const navigate = useNavigate();
//   const { logout, login } = useContext(AuthContext);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });

//     if (name === "password") {
//       const evaluation = zxcvbn(value);
//       setStrength(evaluation.score); // score ranges 0–4
//     }
//   };

//   const getStrengthLabel = () => {
//     switch (strength) {
//       case 0:
//       case 1:
//         return { text: "Weak", color: "red" };
//       case 2:
//         return { text: "Fair", color: "orange" };
//       case 3:
//         return { text: "Good", color: "blue" };
//       case 4:
//         return { text: "Strong", color: "green" };
//       default:
//         return { text: "", color: "" };
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (form.password !== form.password2) {
//       setSnackbar({
//         open: true,
//         message: "Passwords do not match!",
//         severity: "error",
//       });
//       return;
//     }

//     try {
//       logout();
//       localStorage.removeItem("accessToken");
//       localStorage.removeItem("refreshToken");

//       const response = await registerUser(form);

//       login({
//         username: response.username,
//         role: response.role,
//         access: response.access,
//         refresh: response.refresh,
//       });

//       if (response.access && response.refresh) {
//         localStorage.setItem("accessToken", response.access);
//         localStorage.setItem("refreshToken", response.refresh);
//       }

//       setSnackbar({
//         open: true,
//         message:
//           response.role === "admin"
//             ? "Admin registered successfully!"
//             : "User registered successfully!",
//         severity: "success",
//       });

//       setTimeout(() => {
//         if (response.role === "customer") navigate("/customer/dashboard");
//         else if (response.role === "admin") navigate("/admin/dashboard");
//         else navigate("/login");
//       }, 1500);
//     } catch (err) {
//       console.error(err.response?.data);
//       setSnackbar({
//         open: true,
//         message: JSON.stringify(err.response?.data) || "Registration failed",
//         severity: "error",
//       });
//     }
//   };

//   const { text, color } = getStrengthLabel();

//   const isFormValid =
//     strength >= 3 && form.password === form.password2 && form.password !== "";

//   return (
//     <Container maxWidth="xs">
//       <Paper elevation={4} sx={{ p: 3, mt: 5, borderRadius: 3 }}>
//         <Typography variant="h5" align="center" gutterBottom>
//           🐄 ASN Dairy Farm - Register
//         </Typography>
//         <form onSubmit={handleSubmit}>
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Username"
//             name="username"
//             onChange={handleChange}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Email"
//             name="email"
//             onChange={handleChange}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Phone"
//             name="phone"
//             onChange={handleChange}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Password"
//             name="password"
//             type="password"
//             onChange={handleChange}
//           />
//           {/* ✅ Password Strength Meter */}
//           {text && (
//             <Typography
//               variant="body2"
//               sx={{ color: color, fontWeight: "bold", mt: 0.5 }}
//             >
//               Password strength: {text}
//             </Typography>
//           )}
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Confirm Password"
//             name="password2"
//             type="password"
//             onChange={handleChange}
//           />
//           <Button
//             type="submit"
//             fullWidth
//             variant="contained"
//             sx={{ mt: 2 }}
//             disabled={!isFormValid} // 🔒 Disable if weak password or mismatch
//           >
//             Register
//           </Button>
//         </form>
//         <Typography align="center" sx={{ mt: 2 }}>
//           Already have an account? <Link to="/login">Login</Link>
//         </Typography>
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
// }

// export default Register;
