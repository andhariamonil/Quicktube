import React, { useState, useEffect } from "react";
import api from "../services/api";
import VideoSummaryCard from "../components/VideoSummaryCard";

function validateYouTubeUrl(url) {
  if (!url || typeof url !== 'string') {
    return { valid: false, error: 'URL is required' };
  }

  url = url.trim();

  const patterns = [
    /^https?:\/\/(www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /^https?:\/\/youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /^https?:\/\/(www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return { valid: true, videoId: match[match.length - 1], url };
    }
  }

  return { valid: false, error: 'Invalid YouTube URL format' };
}

export default function VideoSummary() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [videos, setVideos] = useState([]);
  const [fetchingVideos, setFetchingVideos] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setFetchingVideos(true);
      const res = await api.get("/api/video/list");
      setVideos(res.data.videos || []);
    } catch (err) {
      console.error("Failed to fetch videos:", err);
    } finally {
      setFetchingVideos(false);
    }
  };

  const submit = async (e) => {
    e?.preventDefault();
    if (!url) return;

    const validation = validateYouTubeUrl(url);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await api.post("/api/video/summary", { url: validation.url });
      setResult({
        id: res.data.videoId,
        videoId: res.data.youtubeId,
        title: res.data.title,
        summary: res.data.summary
      });
      
      // Refresh the videos list
      await fetchVideos();
      setUrl("");
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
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
      if (result?.id === videoId) {
        setResult(null);
      }
    } catch (err) {
      alert("Failed to delete video: " + (err?.response?.data?.error || err.message));
    }
  };

  return (
    <div className="container">
      <div>
        <h1 className="title">Summarize YouTube Video</h1>
        <p className="small" style={{ marginBottom: 24 }}>
          Paste any YouTube URL to get an AI-powered summary
        </p>
      </div>

      <div className="card">
        <form onSubmit={submit} style={{ display: "flex", gap: 12, flexDirection: "column" }}>
          <input 
            className="form-input" 
            value={url} 
            onChange={(e) => {
              setUrl(e.target.value);
              setError(null);
            }}
            placeholder="https://youtube.com/watch?v=..." 
            style={{ fontSize: 15 }}
          />
          <button className="btn" disabled={loading} type="submit" style={{ alignSelf: "flex-start" }}>
            {loading ? (
              <>
                <div className="spinner"></div>
                Processing...
              </>
            ) : (
              "Summarize Video"
            )}
          </button>
        </form>
        {error && (
          <div style={{ 
            color: "#ef4444", 
            marginTop: 12, 
            padding: 12, 
            background: "rgba(239, 68, 68, 0.1)", 
            borderRadius: 6,
            fontSize: 14
          }}>
            {error}
          </div>
        )}
      </div>

      {result && (
        <div style={{ marginTop: 24 }}>
          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
            Latest Summary
          </h3>
          <VideoSummaryCard 
            video={result} 
            onChatClick={() => handleChatClick(result.videoId)}
            onDelete={() => handleDelete(result.id)}
          />
        </div>
      )}

      {fetchingVideos ? (
        <div style={{ marginTop: 40, textAlign: "center" }}>
          <div className="spinner" style={{ margin: "0 auto" }}></div>
          <p className="small" style={{ marginTop: 12 }}>Loading videos...</p>
        </div>
      ) : videos.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
            Previously Summarized ({videos.length})
          </h3>
          <div className="grid">
            {videos.map(v => (
              <VideoSummaryCard 
                key={v.id} 
                video={v} 
                onChatClick={() => handleChatClick(v.videoId)}
                onDelete={() => handleDelete(v.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}