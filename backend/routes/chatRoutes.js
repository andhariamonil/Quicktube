// routes/chatRoutes.js
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { ask, getChatHistory, deleteChat } from "../controllers/chatController.js";

const router = express.Router();
router.post("/ask", authMiddleware, ask);
router.get("/history", authMiddleware, getChatHistory);
router.delete("/:chatId", authMiddleware, deleteChat);

export default router;