import React, { useEffect, useState } from "react";
import VideoSummaryCard from "../components/VideoSummaryCard";
import api from "../services/api";

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/video/list");
      setVideos(res.data.videos || []);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch videos:", err);
      setError("Failed to load videos");
    } finally {
      setLoading(false);
    }
  };

  const handleChatClick = (youtubeId) => {
    localStorage.setItem("qt_last_video", youtubeId);
    window.location.href = "/chat";
  };

  const handleDelete = async (videoId) => {
    if (!window.confirm("Delete this video and all related chats?")) return;
    
    try {
      await api.delete(`/api/video/${videoId}`);
      setVideos((v) => v.filter((video) => video.id !== videoId));
    } catch (err) {
      alert("Failed to delete video: " + (err?.response?.data?.error || err.message));
    }
  };

  return (
    <div className="container" style={{ flex: 1, paddingBottom: 60 }}>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: 24,
        flexWrap: "wrap",
        gap: 16
      }}>
        <div>
          <h1 className="title">Your Videos</h1>
          <p className="small">Manage and explore your summarized videos</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <a href="/video" className="btn">
            Summarize New Video
          </a>
          <a href="/chat" className="btn-ghost">
            Open Chat
          </a>
        </div>
      </div>

      {loading ? (
        <div className="card" style={{ textAlign: "center", padding: 60 }}>
          <div className="spinner" style={{ margin: "0 auto" }}></div>
          <p className="small" style={{ marginTop: 12 }}>Loading your videos...</p>
        </div>
      ) : error ? (
        <div className="card" style={{ textAlign: "center", padding: 60, color: "#ef4444" }}>
          <p>{error}</p>
          <button onClick={fetchVideos} className="btn" style={{ marginTop: 16 }}>
            Try Again
          </button>
        </div>
      ) : videos.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: 60 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📹</div>
          <h3 style={{ marginBottom: 8 }}>No videos yet</h3>
          <p className="small" style={{ marginBottom: 24 }}>
            Start by summarizing your first YouTube video
          </p>
          <a href="/video" className="btn">
            Summarize Your First Video
          </a>
        </div>
      ) : (
        <div className="grid" style={{ gridAutoRows: "1fr" }}>
          {videos.map((v) => (
            <VideoSummaryCard 
              key={v.id} 
              video={v} 
              onChatClick={() => handleChatClick(v.videoId)}
              onDelete={() => handleDelete(v.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}