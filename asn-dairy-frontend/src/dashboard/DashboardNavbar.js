import React, { useContext, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Badge,
  Snackbar,
  Alert,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import LogoutIcon from "@mui/icons-material/Logout";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function DashboardNavbar() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [openSnackbar, setOpenSnackbar] = useState(false);

  // Fake notification count
  const notificationCount = 3;

  const handleLogout = () => {
    // Clear tokens & logout
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    logout();

    // Show snackbar
    setOpenSnackbar(true);

    // Redirect after short delay
    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <>
      <AppBar position="static" sx={{ background: "#1976d2" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Left side: App Name */}
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            ASN Dairy Dashboard
          </Typography>

          {/* Right side: Notifications + Logout */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <IconButton color="inherit">
              <Badge badgeContent={notificationCount} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            <Button
              color="inherit"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{ ml: 2 }}
            >
              Logout
            </Button>
          </div>
        </Toolbar>
      </AppBar>

      {/* ✅ Snackbar */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={1500}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="success"
          sx={{ width: "100%" }}
        >
          User logged out successfully!
        </Alert>
      </Snackbar>
    </>
  );
}

export default DashboardNavbar;
