import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {
  TextField,
  InputAdornment,
  Button,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import StoreIcon from "@mui/icons-material/Store";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLoginClick = () => {
    handleMenuClose();
    navigate("/login"); // ✅ redirect to login page
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px 20px",
        gap: "20px",
        borderBottom: "1px solid #eee",
        backgroundColor: "#fff",
      }}
    >
      {/* 🔍 Search Bar */}
      <TextField
        variant="outlined"
        placeholder="Search for Products, Brands and More"
        size="small"
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
        sx={{ flex: 1, backgroundColor: "#f5f8ff", borderRadius: "8px" }}
      />

      {/* 👤 Login Dropdown */}
      <div>
        <Button
          startIcon={<AccountCircleIcon />}
          onClick={handleMenuOpen}
          color="primary"
        >
          {user ? `Hello, ${user.username}` : "Login"}
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          {!user ? (
            <>
              <MenuItem onClick={handleLoginClick}>Login</MenuItem>
              <MenuItem component={Link} to="/register">
                New customer? Sign Up
              </MenuItem>
              <Divider />
            </>
          ) : (
            <>
              <MenuItem onClick={logout}>Logout</MenuItem>
              <Divider />
            </>
          )}

          <MenuItem component={Link} to="/profile">My Profile</MenuItem>
          <MenuItem>Flipkart Plus Zone</MenuItem>
          <MenuItem component={Link} to="/orders">Orders</MenuItem>
          <MenuItem component={Link} to="/wishlist">Wishlist</MenuItem>
          <MenuItem>Rewards</MenuItem>
          <MenuItem>Gift Cards</MenuItem>
        </Menu>
      </div>

      {/* 🛒 Cart */}
      <Link
        to="/cart"
        style={{
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "5px",
          color: "blue",
        }}
      >
        <ShoppingCartIcon /> Cart
      </Link>

      {/* 🏬 Become a Seller */}
      <Link
        to="/register"
        style={{
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "5px",
          color: "black",
        }}
      >
        <StoreIcon /> Become a Seller
      </Link>
    </div>
  );
}

export default Header;
