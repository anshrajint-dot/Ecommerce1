// Frontend/src/App.jsx

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

// Core Components
import Nav from "./components/Nav";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Admin from "./components/Admin";
import ContactList from "./components/ContactList";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import ProtectedPage from "./components/ProtectedPage";

// Admin Edit Product components (in components/)
import EditProductCard from "./components/EditProductCard";
import EditProduct from "./components/EditProduct";

// Auth components
import Login from "./components/Login";
import Signup from "./components/Signup";

// Protected Route Wrapper
const PrivateRoute = ({ token, children }) => {
  return token ? children : <Navigate to="/login" replace />;
};

// PublicRoute for login/signup (redirect if logged in)
const PublicRoute = ({ token, children }) => {
  return !token ? children : <Navigate to="/" replace />;
};

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // Sync token if changed in another tab
  useEffect(() => {
    const handleStorageChange = () => setToken(localStorage.getItem("token"));
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      <Nav token={token} setToken={setToken} />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <PrivateRoute token={token}>
              <Admin />
            </PrivateRoute>
          }
        />

        {/* Product routes */}
        <Route
          path="/addproduct"
          element={
            <PrivateRoute token={token}>
              <ProductForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/productlist"
          element={
            <PrivateRoute token={token}>
              <ProductList isAdmin={true} />
            </PrivateRoute>
          }
        />

        {/* Admin Edit Product Flow */}
        <Route
          path="/admin/edit-product-card"
          element={
            <PrivateRoute token={token}>
              <EditProductCard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/edit-product/:id"
          element={
            <PrivateRoute token={token}>
              <EditProduct />
            </PrivateRoute>
          }
        />

        {/* Contact list (protected) */}
        <Route
          path="/contactlist"
          element={
            <PrivateRoute token={token}>
              <ContactList />
            </PrivateRoute>
          }
        />

        {/* Auth routes */}
        <Route
          path="/login"
          element={
            <PublicRoute token={token}>
              <Login setToken={setToken} />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute token={token}>
              <Signup setToken={setToken} />
            </PublicRoute>
          }
        />

        {/* Protected routes */}
        <Route
          path="/protected"
          element={
            <PrivateRoute token={token}>
              <ProtectedPage />
            </PrivateRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
