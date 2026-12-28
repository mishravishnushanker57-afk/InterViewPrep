import express from "express";

import {
    startInterview,
    submitAnswer,
    getInterview,
    getInterviewHistory,
} from "../controllers/interview.controller.js";

const router = express.Router();

// Start a new interview
router.post("/start", startInterview);

// Submit an answer
router.post("/submit", submitAnswer);

// Get complete interview history
router.get("/history", getInterviewHistory);

// Get a specific interview by ID
router.get("/:interviewId", getInterview);

export default router;