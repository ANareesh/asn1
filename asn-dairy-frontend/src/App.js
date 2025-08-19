import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";

import Header from "./components/Header";   // ✅ Import Header
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import HomePage from "./pages/auth/HomePage";
import CustomerDashboard from "./dashboard/CustomerDashboard";
import AdminDashboard from "./dashboard/AdminDashboard";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

// ✅ Role-based protected routes
function AdminRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user?.role === "admin" ? children : <Navigate to="/" />;
}

function CustomerRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user?.role === "customer" ? children : <Navigate to="/" />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* ✅ Header is always visible */}
        <Header />  

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
//        <Route path="/reset-password/:uidb64/:token" element={<ResetPasswordPage />} />

          {/* ✅ Protected dashboards */}
          <Route
            path="/dashboard/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/dashboard/customer"
            element={
              <CustomerRoute>
                <CustomerDashboard />
              </CustomerRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;