import express from "express";
import { createFeedback, getFeedback } from "../controllers/feedbackController.js";

const router = express.Router();

// POST /api/feedback
router.post("/", createFeedback);

// GET /api/feedback (для тесту/адмінки; потім можна захистити)
router.get("/", getFeedback);

export default router;
