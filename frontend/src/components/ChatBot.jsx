import React, { useState, useEffect } from "react";
import api from "../services/api";

export default function ChatBot({ onNewEntry }) {
  const [question, setQuestion] = useState("");
  const [videoId, setVideoId] = useState("");
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await api.get("/api/video/list");
      setVideos(res.data.videos || []);
    } catch (err) {
      console.error("Failed to fetch videos:", err);
    }
  };

  const submit = async (e) => {
    e?.preventDefault();
    if (!question.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const res = await api.post("/api/chat/ask", { 
        question, 
        videoId: videoId || null 
      });
      
      const entry = { 
        id: res.data.chatId,
        question, 
        answer: res.data.answer, 
        sources: res.data.sources || [], 
        created_at: res.data.timestamp,
        video_id: videoId || null 
      };
      
      if (onNewEntry) onNewEntry(entry);
      setQuestion("");
    } catch (err) {
      setError(err?.response?.data?.error || "Failed to get answer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <form onSubmit={submit}>
        <div style={{ marginBottom: 16 }}>
          <label className="small" style={{ display: "block", marginBottom: 8 }}>
            Select Video (Optional - leave empty to search all videos)
          </label>
          <select 
            value={videoId} 
            onChange={(e) => setVideoId(e.target.value)} 
            className="form-input"
          >
            <option value="">All videos</option>
            {videos.map(v => (
              <option key={v.id} value={v.id}>
                {v.title}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label className="small" style={{ display: "block", marginBottom: 8 }}>
            Your Question
          </label>
          <textarea 
            value={question} 
            onChange={(e) => setQuestion(e.target.value)} 
            rows={4} 
            className="form-input" 
            placeholder="Ask anything about the video content..."
            required
          />
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <button className="btn" disabled={loading} type="submit">
            {loading ? (
              <>
                <div className="spinner"></div>
                Thinking...
              </>
            ) : (
              "Ask Question"
            )}
          </button>
          {error && <div className="small" style={{ color: "#ef4444" }}>{error}</div>}
        </div>
      </form>
    </div>
  );
}