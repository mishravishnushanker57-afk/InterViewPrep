
import express from "express";

import {
    startInterview,
    submitAnswer,
    getInterview,
    getInterviewHistory,
} from "../controllers/interview.controller.js";

const router = express.Router();

router.post("/start", startInterview);
router.post("/submit", submitAnswer);
router.get("/history", getInterviewHistory);
router.get("/:interviewId", getInterview);

export default router;
