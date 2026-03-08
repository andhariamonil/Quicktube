// controllers/videoController.js
import { client } from "../config/db.js";
import { getEmbedding, summarize } from "../utils/hfClient.js";
import { Innertube } from "youtubei.js";

function extractYouTubeId(url) {
  const m = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
  return m ? m[1] : null;
}

function chunkText(text, maxChars = 1500, overlap = 200) {
  const chunks = [];
  let i = 0;
  while (i < text.length) {
    const piece = text.slice(i, i + maxChars);
    chunks.push(piece.trim());
    i += maxChars - overlap;
  }
  return chunks;
}

// ✅ NEW: Get user's videos only
export async function getUserVideos(req, res) {
  try {
    const result = await client.query(
      `SELECT id, youtube_id, title, summary, url, created_at 
       FROM videos 
       WHERE user_id = $1 
       ORDER BY created_at DESC`,
      [req.user.id]
    );

    res.json({ 
      videos: result.rows.map(v => ({
        id: v.id,
        videoId: v.youtube_id,
        title: v.title,
        summary: v.summary,
        url: v.url,
        createdAt: v.created_at
      }))
    });
  } catch (err) {
    console.error("get user videos error:", err);
    res.status(500).json({ error: "Server error" });
  }
}

// ✅ NEW: Delete a video (with ownership check)
export async function deleteVideo(req, res) {
  try {
    const { videoId } = req.params;
    
    // Verify ownership
    const check = await client.query(
      "SELECT user_id FROM videos WHERE id = $1",
      [videoId]
    );

    if (check.rows.length === 0) {
      return res.status(404).json({ error: "Video not found" });
    }

    if (check.rows[0].user_id !== req.user.id) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    // Delete chunks first (foreign key constraint)
    await client.query("DELETE FROM chunks WHERE video_id = $1", [videoId]);
    
    // Delete chats related to this video
    await client.query("DELETE FROM chats WHERE video_id = $1", [videoId]);
    
    // Delete video
    await client.query("DELETE FROM videos WHERE id = $1", [videoId]);
    
    res.json({ success: true });
  } catch (err) {
    console.error("delete video error:", err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function summarizeVideo(req, res) {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "url required" });

  const ytId = extractYouTubeId(url);
  if (!ytId) return res.status(400).json({ error: "Invalid YouTube URL" });

  try {
    const yt = await Innertube.create({
      client: "ANDROID",
      fetch: globalThis.fetch,
      parse: {
        full: false,
        ignore_errors: true,
        skip_invalid_types: true,
        engagement_panel: false,
        structured_description: false,
        menu: false,
        content_display: false,
        navigation: false
      }
    });

    const info = await yt.getInfo(ytId, {
      client: "ANDROID",
      parse: {
        full: false,
        ignore_errors: true,
        skip_invalid_types: true,
        engagement_panel: false,
        structured_description: false,
        menu: false,
        content_display: false,
        navigation: false
      }
    });

    const title = info.basic_info?.title || "Untitled";

    let transcriptText = "";
    try {
      const transcript = await info.getTranscript();

      if (transcript?.transcript?.content?.body?.initial_segments) {
        transcriptText = transcript.transcript.content.body.initial_segments
          .map(seg => seg.snippet?.text || "")
          .join(" ");
      }
    } catch (e) {
      console.warn("Transcript unavailable.", e?.message);
    }

    if (!transcriptText || transcriptText.trim().length < 20) {
      return res.status(400).json({
        error: "Transcript unavailable or disabled for this video"
      });
    }

    // Check if this user already has this video
    const existing = await client.query(
      "SELECT id FROM videos WHERE user_id = $1 AND youtube_id = $2",
      [req.user.id, ytId]
    );

    let videoId;

    if (existing.rows.length > 0) {
      // Update existing video
      videoId = existing.rows[0].id;
      await client.query(
        "UPDATE videos SET title = $1, url = $2 WHERE id = $3",
        [title, url, videoId]
      );
      
      // Delete old chunks
      await client.query("DELETE FROM chunks WHERE video_id = $1", [videoId]);
    } else {
      // Insert new video for current user
      const insert = await client.query(
        `INSERT INTO videos (user_id, youtube_id, url, title)
         VALUES ($1,$2,$3,$4)
         RETURNING id`,
        [req.user.id, ytId, url, title]
      );
      videoId = insert.rows[0].id;
    }

    // Chunk + embed + store
    const chunks = chunkText(transcriptText, 1500, 200);

    for (const chunk of chunks) {
      const embedding = await getEmbedding(chunk);
      const vectorString = `[${embedding.join(',')}]`;
      
      await client.query(
        "INSERT INTO chunks (video_id, content, embedding) VALUES ($1,$2,$3)",
        [videoId, chunk, vectorString]
      );
    }

    const textToSummarize = transcriptText.slice(0, 4000);
    const summary = await summarize(textToSummarize);

    await client.query(
      "UPDATE videos SET summary=$1 WHERE id=$2",
      [summary, videoId]
    );

    res.json({ 
      ok: true, 
      videoId: videoId, 
      youtubeId: ytId,
      title, 
      summary 
    });

  } catch (err) {
    console.error("summarizeVideo error:", err);
    res.status(500).json({ error: "Server error" });
  }
}