import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VideoPage from "./pages/VideoSummary.jsx";
import Chat from "./pages/Chat.jsx";
import "./App.css";

function RequireAuth({ children }) {
  const token = localStorage.getItem("qt_token");
  if (!token) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("qt_theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("qt_theme", theme);
  }, [theme]);

  const token = localStorage.getItem("qt_token");

  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      flexDirection: "column" 
    }}>
      <Navbar theme={theme} setTheme={setTheme} />
      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Routes>
          <Route path="/" element={token ? <Navigate to="/home" replace /> : <Landing />} />
          <Route path="/login" element={token ? <Navigate to="/home" replace /> : <Login />} />
          <Route path="/signup" element={token ? <Navigate to="/home" replace /> : <Signup />} />
          <Route path="/home" element={<RequireAuth><Home /></RequireAuth>} />
          <Route path="/video" element={<RequireAuth><VideoPage /></RequireAuth>} />
          <Route path="/chat" element={<RequireAuth><Chat /></RequireAuth>} />
          <Route path="*" element={<Navigate to={token ? "/home" : "/"} replace />} />
        </Routes>
      </main>
      {token && (
        <footer className="footer">
          © 2025 QuickTube - Your AI-Powered YouTube Learning Assistant
        </footer>
      )}
    </div>
  );
}