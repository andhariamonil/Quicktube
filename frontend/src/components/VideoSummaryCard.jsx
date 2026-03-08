import React from "react";

export default function VideoSummaryCard({ video, onChatClick, onDelete }) {
  return (
    <div className="card" style={{ 
      display: "flex", 
      flexDirection: "column",
      height: "100%" 
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "start", marginBottom: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>
            {video.title || "Untitled"}
          </div>
          <div className="small">{video.videoId}</div>
        </div>
        {onDelete && (
          <button 
            onClick={() => onDelete(video.videoId || video.id)}
            className="btn-danger"
            style={{ 
              padding: "6px 12px", 
              fontSize: 12,
              minWidth: "auto"
            }}
          >
            Delete
          </button>
        )}
      </div>
      
      {/* Summary section with fixed height */}
      <div style={{ 
        flex: 1,
        marginTop: 12, 
        marginBottom: 16,
        overflow: "hidden"
      }}>
        <p style={{ 
          color: "var(--text-secondary)", 
          whiteSpace: "pre-wrap",
          lineHeight: 1.6,
          fontSize: 14,
          display: "-webkit-box",
          WebkitLineClamp: 6,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          textOverflow: "ellipsis"
        }}>
          {video.summary}
        </p>
      </div>
      
      {/* Buttons always at the bottom */}
      <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
        <button 
          className="btn-ghost" 
          onClick={() => {
            navigator.clipboard?.writeText(video.videoId || video.id);
            alert("Video ID copied!");
          }}
          style={{ flex: 1 }}
        >
          Copy ID
        </button>
        <button 
          className="btn" 
          onClick={() => onChatClick?.(video.videoId || video.id)}
          style={{ flex: 2 }}
        >
          Chat about this
        </button>
      </div>
    </div>
  );
}