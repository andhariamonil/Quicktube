import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  // Sample video thumbnails that will scroll horizontally
  const sampleVideos = [
    { id: 1, title: "Learn React in 2024", videoId: "dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg" },
    { id: 2, title: "Python Tutorial", videoId: "rfscVS0vtbw", thumb: "https://img.youtube.com/vi/rfscVS0vtbw/mqdefault.jpg" },
    { id: 3, title: "Web Development", videoId: "pQN-pnXPaVg", thumb: "https://img.youtube.com/vi/pQN-pnXPaVg/mqdefault.jpg" },
    { id: 4, title: "Machine Learning", videoId: "aircAruvnKk", thumb: "https://img.youtube.com/vi/aircAruvnKk/mqdefault.jpg" },
    { id: 5, title: "JavaScript ES6", videoId: "NCwa_xi0Uuc", thumb: "https://img.youtube.com/vi/NCwa_xi0Uuc/mqdefault.jpg" },
    { id: 6, title: "Node.js Guide", videoId: "TlB_eWDSMt4", thumb: "https://img.youtube.com/vi/TlB_eWDSMt4/mqdefault.jpg" },
  ];

  return (
    <div style={{ background: "linear-gradient(135deg, #141e30 0%, #243b55 50%, #06b6d4 100%)", minHeight: "100vh" }}>
      {/* Hero Section */}
      <div className="container" style={{ paddingTop: 60, paddingBottom: 60 }}>
        <div style={{ textAlign: "center", color: "white" }}>
          <h1 style={{ fontSize: 56, fontWeight: 800, margin: 0, textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>
            QuickTube
          </h1>
          <p style={{ fontSize: 24, marginTop: 16, opacity: 0.95 }}>
            Unlock the power of YouTube videos with AI
          </p>
          <p style={{ fontSize: 18, marginTop: 12, opacity: 0.85, maxWidth: 600, margin: "12px auto 0" }}>
            Instantly summarize any YouTube video and chat with its content using advanced AI and semantic search
          </p>
          
          <div style={{ marginTop: 32, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/signup" className="btn" style={{ 
              textDecoration: "none", 
              padding: "16px 32px", 
              fontSize: 18,
              background: "white",
              color: "#141e30",
              fontWeight: 600,
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
            }}>
              Get Started Free
            </Link>
            <Link to="/login" className="btn-ghost" style={{ 
              textDecoration: "none", 
              padding: "16px 32px", 
              fontSize: 18,
              color: "white",
              borderColor: "white",
              fontWeight: 600
            }}>
              Sign In
            </Link>
          </div>
        </div>

        {/* Scrolling Video Thumbnails */}
        <div style={{ 
          marginTop: 60, 
          overflow: "hidden",
          borderRadius: 12,
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)"
        }}>
          <div style={{
            display: "flex",
            animation: "scroll 30s linear infinite",
            gap: 16
          }}>
            {[...sampleVideos, ...sampleVideos].map((video, idx) => (
              <a 
                key={idx}
                href={`https://www.youtube.com/watch?v=${video.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  minWidth: 280,
                  background: "white",
                  borderRadius: 8,
                  padding: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                }}
              >
                <div style={{ position: "relative" }}>
                  <img 
                    src={video.thumb} 
                    alt={video.title}
                    style={{ 
                      width: "100%", 
                      borderRadius: 6,
                      aspectRatio: "16/9",
                      objectFit: "cover"
                    }}
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180'%3E%3Crect fill='%23667eea' width='320' height='180'/%3E%3Ctext fill='white' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle' font-size='20' font-family='Arial'%3EVideo Thumbnail%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  {/* Play button overlay */}
                  <div style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 48,
                    height: 48,
                    background: "rgba(0, 0, 0, 0.7)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none"
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                  </div>
                </div>
                <p style={{ 
                  marginTop: 8, 
                  fontWeight: 600, 
                  fontSize: 14, 
                  color: "#0f1724",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                }}>
                  {video.title}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section - Now with dark mode support */}
      <div style={{ 
        background: "var(--bg-primary)", 
        padding: "80px 0",
        transition: "background 0.3s ease"
      }}>
        <div className="container">
          <h2 style={{ 
            fontSize: 36, 
            fontWeight: 700, 
            textAlign: "center", 
            marginBottom: 16,
            color: "var(--text-primary)"
          }}>
            How It Works
          </h2>
          <p style={{ 
            textAlign: "center", 
            color: "var(--text-tertiary)", 
            fontSize: 18, 
            marginBottom: 48 
          }}>
            Three simple steps to transform your YouTube learning experience
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
            <div className="card" style={{ 
              textAlign: "center", 
              padding: 32,
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)"
            }}>
              <div style={{ 
                width: 64, 
                height: 64, 
                background: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)", 
                borderRadius: "50%", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: 28
              }}>
                📺
              </div>
              <h3 style={{ 
                fontSize: 20, 
                fontWeight: 600, 
                marginBottom: 12,
                color: "var(--text-primary)"
              }}>
                1. Paste Video URL
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Simply paste any YouTube video URL into QuickTube
              </p>
            </div>

            <div className="card" style={{ 
              textAlign: "center", 
              padding: 32,
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)"
            }}>
              <div style={{ 
                width: 64, 
                height: 64, 
                background: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)", 
                borderRadius: "50%", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: 28
              }}>
                🤖
              </div>
              <h3 style={{ 
                fontSize: 20, 
                fontWeight: 600, 
                marginBottom: 12,
                color: "var(--text-primary)"
              }}>
                2. AI Processes
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Our AI extracts, analyzes, and creates embeddings using advanced NLP
              </p>
            </div>

            <div className="card" style={{ 
              textAlign: "center", 
              padding: 32,
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)"
            }}>
              <div style={{ 
                width: 64, 
                height: 64, 
                background: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)", 
                borderRadius: "50%", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: 28
              }}>
                💬
              </div>
              <h3 style={{ 
                fontSize: 20, 
                fontWeight: 600, 
                marginBottom: 12,
                color: "var(--text-primary)"
              }}>
                3. Chat & Learn
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Ask questions and get instant answers from the video content
              </p>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link to="/signup" className="btn" style={{ 
              textDecoration: "none", 
              padding: "16px 48px", 
              fontSize: 18,
              background: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
              fontWeight: 600,
              boxShadow: "0 4px 15px rgba(6, 182, 212, 0.4)",
              border: "none"
            }}>
              Start Learning Smarter
            </Link>
          </div>
        </div>
      </div>

      {/* Add CSS animation */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}