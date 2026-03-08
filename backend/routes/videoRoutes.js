// routes/videoRoutes.js
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { summarizeVideo, getUserVideos, deleteVideo } from "../controllers/videoController.js";

const router = express.Router();

router.post("/summary", authMiddleware, summarizeVideo);
router.get("/list", authMiddleware, getUserVideos);
router.delete("/:videoId", authMiddleware, deleteVideo);

export default router;