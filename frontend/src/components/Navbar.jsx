import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar({ theme, setTheme, onLogout }) {
  const token = localStorage.getItem("qt_token");
  const user = (() => {
    try { return JSON.parse(localStorage.getItem("qt_user")); } catch { return null; }
  })();
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    // Clear ALL localStorage data
    localStorage.clear();
    
    // Call the onLogout callback to update parent state
    if (onLogout) onLogout();
    
    // Navigate to landing page
    navigate("/", { replace: true });
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  return (
    <header className="app-header">
      <div className="app-nav">
        <Link to={token ? "/home" : "/"} className="brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
          </svg>
          QuickTube
        </Link>

        {token && (
          <nav className="nav-links">
            <Link 
              to="/home" 
              className={`nav-link ${location.pathname === '/home' ? 'active' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/video" 
              className={`nav-link ${location.pathname === '/video' ? 'active' : ''}`}
            >
              Summarize
            </Link>
            <Link 
              to="/chat" 
              className={`nav-link ${location.pathname === '/chat' ? 'active' : ''}`}
            >
              Chat
            </Link>
          </nav>
        )}

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {/* Dark Mode Toggle */}
          <div className="theme-toggle" onClick={toggleTheme}>
            <button className={`theme-toggle-btn ${theme === 'light' ? 'active' : ''}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            </button>
            <button className={`theme-toggle-btn ${theme === 'dark' ? 'active' : ''}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </button>
          </div>

          {!token ? (
            <>
              <Link to="/login" className="btn-ghost">Login</Link>
              <Link to="/signup" className="btn">Sign up</Link>
            </>
          ) : (
            <>
              <span className="small">{user?.email}</span>
              <button onClick={logout} className="btn-ghost">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}