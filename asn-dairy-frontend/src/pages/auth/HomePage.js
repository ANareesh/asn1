import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import DashboardNavbar from "../../dashboard/DashboardNavbar";
import {
  Container,
  Typography,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";

function HomePage() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // ✅ All hooks at top level
  const [open, setOpen] = useState(false);

  // Redirect immediately if user is not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    // Clear tokens & logout
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    logout();

    // Show Snackbar
    setOpen(true);

    // Redirect immediately
    navigate("/login");
  };

  // Nothing is rendered if user is null
  if (!user) return null;

  return (
    <div>
      <DashboardNavbar />

      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3, textAlign: "center" }}>
          <Typography variant="h5" gutterBottom>
            {user?.role === "admin"
              ? `Welcome Admin, ${user?.username || "User"}!`
              : `Welcome, ${user?.username || "User"}!`}
          </Typography>
        </Paper>

        <Snackbar
          open={open}
          autoHideDuration={1500}
          onClose={() => setOpen(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setOpen(false)}
            severity="success"
            sx={{ width: "100%" }}
          >
            User logged out successfully!
          </Alert>
        </Snackbar>
      </Container>
    </div>
  );
}

export default HomePage;

