import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import History from "./pages/History";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  return (
    <div style={{ padding: "20px" }}>

      <h1>🎤 SpeakFlow Pro</h1>

      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
        <Link to="/history" style={{ marginRight: "15px" }}>History</Link>
        <Link to="/login">Login</Link>
      </nav>

     <Routes>

  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  <Route
    path="/"
    element={
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    }
  />

  <Route
    path="/history"
    element={
      <ProtectedRoute>
        <History />
      </ProtectedRoute>
    }
  />

</Routes>

    </div>
  );
}

export default App;