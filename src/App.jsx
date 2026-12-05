
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Registration from "./Pages/Registration";
import LoginPage from "./Pages/LoginPage";
import Dashboard from "./Pages/Dashboard";

import { AuthProvider, useAuth } from "./Contexts/AuthContext";

function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return user ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/register" element={<Registration />} />

      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
