
import mongoose from "mongoose";

import Interview from "../models/interview.model.js";
import { interviewAgent } from "../agents/interview.agent.js";
import { feedbackAgent } from "../agents/feedback.agent.js";
import { summaryAgent } from "../agents/summary.agent.js";


// START INTERVIEW
export const startInterview = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];

        const {
            type,
            role,
            resume,
            resumeId,
            useResume = false,
        } = req.body;

        if (!userId || !type || !role) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields",
            });
        }

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID",
            });
        }

        // Generate interview questions
        const questions = await interviewAgent({
            type,
            role,
            resume,
            useResume,
        });

        if (!Array.isArray(questions) || questions.length === 0) {
            return res.status(500).json({
                success: false,
                message: "Failed to generate interview questions",
            });
        }

        // Save interview in MongoDB
        const interview = await Interview.create({
            userId,
            type,
            role,
            userResume: resumeId || undefined,
            questions,
            currentQuestion: 0,
            status: "in-progress",
        });

        return res.status(201).json({
            success: true,
            message: "Interview started successfully",
            interviewId: interview._id,
            currentQuestion: 0,
            totalQuestions: interview.questions.length,
            question: interview.questions[0],
        });

    } catch (error) {
        console.error("Error starting interview:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to start interview",
        });
    }
};


// SUBMIT ANSWER
export const submitAnswer = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];

        const { interviewId, answer } = req.body;

        if (!userId || !interviewId || !answer?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields",
            });
        }

        if (
            !mongoose.Types.ObjectId.isValid(userId) ||
            !mongoose.Types.ObjectId.isValid(interviewId)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID or interview ID",
            });
        }

        // Find interview belonging to this user
        const interview = await Interview.findOne({
            _id: interviewId,
            userId,
        });

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview not found",
            });
        }

        if (interview.status !== "in-progress") {
            return res.status(400).json({
                success: false,
                message: "This interview is not in progress",
            });
        }

        const questionIndex = interview.currentQuestion;
        const currentQuestion = interview.questions[questionIndex];

        if (!currentQuestion) {
            return res.status(400).json({
                success: false,
                message: "No pending question found",
            });
        }

        // Evaluate user's answer
        const feedback = await feedbackAgent({
            question: currentQuestion.question,
            answer: answer.trim(),
            difficulty: currentQuestion.difficulty,
        });

        // Save answer and feedback
        currentQuestion.userAnswer = answer.trim();
        currentQuestion.feedback = feedback;

        // Move to next question
        interview.currentQuestion += 1;

        const completed =
            interview.currentQuestion >= interview.questions.length;

        // If all questions are answered, generate final report
        if (completed) {

            const report = await summaryAgent({
                role: interview.role,
                type: interview.type,
                questions: interview.questions,
            });

            interview.overallScore = report.overallScore;
            interview.strengths = report.strengths;
            interview.weaknesses = report.weaknesses;
            interview.recommendations = report.recommendations;
            interview.summary = report.summary;

            interview.status = "completed";

            await interview.save();

            return res.status(200).json({
                success: true,
                message: "Interview completed successfully",
                completed: true,
                feedback,
                report,
            });
        }

        await interview.save();

        return res.status(200).json({
            success: true,
            message: "Answer submitted successfully",
            completed: false,
            feedback,
            currentQuestion: interview.currentQuestion,
            totalQuestions: interview.questions.length,
            question: interview.questions[interview.currentQuestion],
        });

    } catch (error) {
        console.error("Error submitting answer:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to submit answer",
        });
    }
};


// GET SINGLE INTERVIEW
export const getInterview = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        const { interviewId } = req.params;

        if (!userId || !interviewId) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields",
            });
        }

        if (
            !mongoose.Types.ObjectId.isValid(userId) ||
            !mongoose.Types.ObjectId.isValid(interviewId)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID or interview ID",
            });
        }

        const interview = await Interview.findOne({
            _id: interviewId,
            userId,
        });

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview not found",
            });
        }

        return res.status(200).json({
            success: true,
            interview,
        });

    } catch (error) {
        console.error("Error fetching interview:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch interview",
        });
    }
};

// GET ALL USER INTERVIEWS
export const getInterviewHistory = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required",
            });
        }

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID",
            });
        }

        const interviews = await Interview.find({ userId })
            .select("-questions.userAnswer -questions.feedback")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalInterviews: interviews.length,
            interviews,
        });

    } catch (error) {
        console.error("Error fetching interview history:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch interview history",
        });
    }
};