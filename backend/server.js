// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDb } from "./config/db.js";  // ✅ Matches your updated db.js
import authRoutes from "./routes/authRoutes.js";
import videoRoutes from "./routes/videoRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Routes

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Quicktube API!" });
});
app.use("/api/auth", authRoutes);
app.use("/api/video", videoRoutes);
app.use("/api/chat", chatRoutes);

// Get port from .env
const PORT = process.env.SERVER_PORT || 5000; // ✅ Use SERVER_PORT for consistency with your .env

// Start server with DB init
async function startServer() {
  try {
    await initDb(); // Connect to PostgreSQL + initialize pgvector
    app.listen(PORT, () => {
      console.log(`🚀 Backend running successfully on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
