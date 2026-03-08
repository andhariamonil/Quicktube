// Signup.jsx
import React, { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await api.post("/api/auth/signup", { name, email, password });
      localStorage.setItem("qt_token", res.data.token);
      localStorage.setItem("qt_user", JSON.stringify(res.data.user));
      navigate("/home");
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      minHeight: "calc(100vh - 200px)"
    }}>
      <div style={{ maxWidth: 480, width: "100%" }} className="card">
        <h1 className="title">Create Account</h1>
        <p className="small" style={{ marginBottom: 24 }}>
          Start learning smarter with QuickTube
        </p>

        <form onSubmit={submit} style={{ display: "grid", gap: 16 }}>
          <div>
            <label className="small" style={{ display: "block", marginBottom: 8 }}>
              Full Name
            </label>
            <input 
              className="form-input" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="small" style={{ display: "block", marginBottom: 8 }}>
              Email Address
            </label>
            <input 
              type="email"
              className="form-input" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="small" style={{ display: "block", marginBottom: 8 }}>
              Password
            </label>
            <input 
              type="password" 
              className="form-input" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="••••••••"
              minLength={6}
            />
          </div>

          {error && (
            <div style={{ 
              color: "#ef4444", 
              padding: 12, 
              background: "rgba(239, 68, 68, 0.1)", 
              borderRadius: 6,
              fontSize: 14
            }}>
              {error}
            </div>
          )}

          <button className="btn" disabled={loading} type="submit" style={{ width: "100%" }}>
            {loading ? (
              <>
                <div className="spinner"></div>
                Creating account...
              </>
            ) : (
              "Create Account"
            )}
          </button>

          <div style={{ textAlign: "center" }}>
            <span className="small">Already have an account? </span>
            <Link to="/login" style={{ color: "var(--accent-primary)", fontWeight: 500 }}>
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}