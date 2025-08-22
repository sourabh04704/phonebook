// src/App.js
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Contacts from "./Contacts";
import Register from "./Register";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Sync token changes from localStorage (e.g. after logout)
  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem("token"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to={token ? "/contacts" : "/login"} />} />

        {/* Login page (pass setToken so Login can update state after login) */}
        <Route path="/login" element={<Login setToken={setToken} />} />

        <Route path="/register" element={<Register />} />
        
        {/* Protected contacts page */}
        <Route
          path="/contacts"
          element={token ? <Contacts setToken={setToken} /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
