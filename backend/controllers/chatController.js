// controllers/chatController.js
import { client } from "../config/db.js";
import { getEmbedding, generateFromPrompt } from "../utils/hfClient.js";

export async function ask(req, res) {
  try {
    const { question, videoId } = req.body;
    if (!question) {
      return res.status(400).json({ error: "question required" });
    }

    const qEmb = await getEmbedding(question);
    const vectorString = `[${qEmb.join(',')}]`;

    const sql = videoId
      ? `
        SELECT id, content,
               1 - (embedding <=> $1) AS similarity
        FROM chunks
        WHERE video_id = $2
        ORDER BY embedding <=> $1
        LIMIT 6
      `
      : `
        SELECT id, content,
               1 - (embedding <=> $1) AS similarity
        FROM chunks
        ORDER BY embedding <=> $1
        LIMIT 6
      `;

    const params = videoId ? [vectorString, videoId] : [vectorString];
    const r = await client.query(sql, params);
    const rows = r.rows;

    const context = rows.map((row) => row.content).join("\n\n");

    const prompt = `Answer the question based only on the following context:

${context}

Question: ${question}
Answer:`;

    const answer = await generateFromPrompt(prompt);

    // Save chat with user_id
    const chatResult = await client.query(
      `INSERT INTO chats (user_id, video_id, question, answer)
       VALUES ($1, $2, $3, $4)
       RETURNING id, created_at`,
      [req.user.id, videoId || null, question, answer]
    );

    res.json({
      answer,
      sources: rows.map(r => ({
        id: r.id,
        similarity: Number(r.similarity)
      })),
      chatId: chatResult.rows[0].id,
      timestamp: chatResult.rows[0].created_at
    });

  } catch (err) {
    console.error("chat ask error:", err);
    res.status(500).json({ error: "Server error" });
  }
}

// NEW: Get user's chat history
export async function getChatHistory(req, res) {
  try {
    const result = await client.query(
      `SELECT id, video_id, question, answer, created_at 
       FROM chats 
       WHERE user_id = $1 
       ORDER BY created_at DESC 
       LIMIT 50`,
      [req.user.id]
    );

    res.json({ chats: result.rows });
  } catch (err) {
    console.error("get chat history error:", err);
    res.status(500).json({ error: "Server error" });
  }
}

// NEW: Delete a chat
export async function deleteChat(req, res) {
  try {
    const { chatId } = req.params;
    
    // Verify ownership
    const check = await client.query(
      "SELECT user_id FROM chats WHERE id = $1",
      [chatId]
    );

    if (check.rows.length === 0) {
      return res.status(404).json({ error: "Chat not found" });
    }

    if (check.rows[0].user_id !== req.user.id) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await client.query("DELETE FROM chats WHERE id = $1", [chatId]);
    res.json({ success: true });
  } catch (err) {
    console.error("delete chat error:", err);
    res.status(500).json({ error: "Server error" });
  }
}