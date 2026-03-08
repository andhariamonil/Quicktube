import React, { useEffect, useState } from "react";
import ChatBot from "../components/ChatBot";
import api from "../services/api";

export default function Chat() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch chat history from backend
  useEffect(() => {
    fetchChatHistory();
  }, []);

  const fetchChatHistory = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/chat/history");
      setHistory(res.data.chats || []);
    } catch (err) {
      console.error("Failed to fetch chat history:", err);
      setError("Failed to load chat history");
    } finally {
      setLoading(false);
    }
  };

  const handleNewEntry = (entry) => {
    setHistory((h) => [entry, ...h]);
  };

  const handleDelete = async (chatId) => {
    if (!window.confirm("Delete this conversation?")) return;
    
    try {
      await api.delete(`/api/chat/${chatId}`);
      setHistory((h) => h.filter((chat) => chat.id !== chatId));
    } catch (err) {
      alert("Failed to delete chat");
    }
  };

  const formatAnswer = (answer) => {
    // Format code blocks
    const parts = [];
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(answer)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          <span key={lastIndex}>{answer.substring(lastIndex, match.index)}</span>
        );
      }

      const language = match[1] || 'plaintext';
      const code = match[2];
      parts.push(
        <pre key={match.index} style={{ 
          background: "var(--bg-tertiary)", 
          padding: 16, 
          borderRadius: 8, 
          overflow: "auto",
          margin: "12px 0",
          border: "1px solid var(--border-color)"
        }}>
          <code>{code}</code>
        </pre>
      );

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < answer.length) {
      parts.push(<span key={lastIndex}>{answer.substring(lastIndex)}</span>);
    }

    return parts.length > 0 ? parts : answer;
  };

  return (
    <div className="container" style={{ minHeight: "calc(100vh - 160px)", paddingBottom: 60 }}>
      <div className="title">Chat with Your Videos</div>
      <p className="small" style={{ marginBottom: 24 }}>
        Ask questions about any video you've summarized
      </p>

      <ChatBot onNewEntry={handleNewEntry} />

      <div style={{ marginTop: 40, marginBottom: 40 }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>
          Conversation History
        </h2>

        {loading ? (
          <div className="card" style={{ textAlign: "center", padding: 40 }}>
            <div className="spinner" style={{ margin: "0 auto" }}></div>
            <p className="small" style={{ marginTop: 12 }}>Loading chats...</p>
          </div>
        ) : error ? (
          <div className="card" style={{ textAlign: "center", padding: 40, color: "#ef4444" }}>
            {error}
          </div>
        ) : history.length === 0 ? (
          <div className="card" style={{ textAlign: "center", padding: 40 }}>
            <p className="small">No conversations yet. Start by asking a question above!</p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {history.map((chat) => (
              <div key={chat.id} className="card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                  <div className="small">{new Date(chat.created_at).toLocaleString()}</div>
                  <button 
                    onClick={() => handleDelete(chat.id)} 
                    className="btn-danger" 
                    style={{ padding: "4px 12px", fontSize: 12 }}
                  >
                    Delete
                  </button>
                </div>
                
                <div style={{ marginBottom: 12 }}>
                  <strong style={{ color: "var(--accent-primary)" }}>Q:</strong> {chat.question}
                </div>
                
                <div>
                  <strong style={{ color: "var(--accent-primary)" }}>A:</strong>
                  <div style={{ whiteSpace: "pre-wrap", marginTop: 8, lineHeight: 1.6 }}>
                    {formatAnswer(chat.answer)}
                  </div>
                </div>

                {chat.video_id && (
                  <div className="small" style={{ marginTop: 12, padding: 8, background: "var(--bg-secondary)", borderRadius: 6 }}>
                    Video ID: {chat.video_id}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}