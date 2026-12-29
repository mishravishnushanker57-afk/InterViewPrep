
import mongoose from "mongoose";

import Interview from "../models/interview.model.js";

import { interviewAgent } from "../agents/interview.agent.js";
import { feedbackAgent } from "../agents/feedback.agent.js";
import { summaryAgent } from "../agents/summary.agent.js";


// ========================================
// START INTERVIEW
// ========================================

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
                error: "Missing required fields",
            });
        }

        if (!["hr", "technical"].includes(type)) {
            return res.status(400).json({
                error: "Invalid interview type",
            });
        }

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                error: "Invalid user ID",
            });
        }

        if (resumeId && !mongoose.Types.ObjectId.isValid(resumeId)) {
            return res.status(400).json({
                error: "Invalid resume ID",
            });
        }

        if (typeof useResume !== "boolean") {
            return res.status(400).json({
                error: "useResume must be a boolean",
            });
        }

        if (useResume && !resume) {
            return res.status(400).json({
                error: "Provide resume data when useResume is true",
            });
        }

        const firstQuestion = await interviewAgent({
            role,
            type,
            resume,
            useResume,
            messages: [],
            questions: [],
            currentQuestionType: "",
            currentTopic: "",
            mainQuestionIndex: 0,
            followUpCount: 0,
            maxFollowUpsPerTopic: 3,
            feedback: null,
        });

        if (
            firstQuestion.action !== "start" ||
            firstQuestion.questionType !== "intro"
        ) {
            throw new Error("Invalid initial interview response");
        }

        const interview = await Interview.create({
            userId,
            type,
            role,
            userResume: resumeId || undefined,
            resumeSnapshot: useResume ? resume : null,
            useResume,

            currentQuestion: 0,
            currentTopic: firstQuestion.topic,
            mainQuestionIndex: 0,
            followUpCount: 0,
            maxFollowUpsPerTopic: 3,

            messages: [
                {
                    role: "interviewer",
                    content: firstQuestion.message,
                },
            ],

            questions: [
                {
                    question: firstQuestion.message,
                    topic: firstQuestion.topic,
                    questionType: "intro",
                    difficulty: firstQuestion.difficulty,
                },
            ],

            status: "in-progress",
        });

        return res.status(201).json({
            success: true,
            interviewId: interview._id,
            currentQuestion: firstQuestion.message,
            currentQuestionIndex: 0,
            totalQuestions: 1,
            status: interview.status,
        });

    } catch (error) {
        console.error("startInterview error:", error);

        return res.status(500).json({
            error: "Failed to start interview",
        });
    }
};


// ========================================
// SUBMIT ANSWER
// ========================================

export const submitAnswer = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        const { interviewId, answer } = req.body;

        if (!userId || !interviewId || typeof answer !== "string") {
            return res.status(400).json({
                error: "Missing required fields",
            });
        }

        if (
            !mongoose.Types.ObjectId.isValid(userId) ||
            !mongoose.Types.ObjectId.isValid(interviewId)
        ) {
            return res.status(400).json({
                error: "Invalid user or interview ID",
            });
        }

        const trimmedAnswer = answer.trim();

        if (!trimmedAnswer) {
            return res.status(400).json({
                error: "Answer cannot be empty",
            });
        }

        const interview = await Interview.findOne({
            _id: interviewId,
            userId,
        });

        if (!interview) {
            return res.status(404).json({
                error: "Interview not found",
            });
        }

        if (interview.status !== "in-progress") {
            return res.status(400).json({
                error: "Interview is not in progress",
            });
        }

        const currentQuestion =
            interview.questions[interview.currentQuestion];

        if (!currentQuestion) {
            return res.status(400).json({
                error: "No pending question found",
            });
        }

        if (currentQuestion.userAnswer) {
            return res.status(409).json({
                error: "This question has already been answered",
            });
        }


        // 1. Evaluate the candidate's answer.

        const feedback = await feedbackAgent({
            role: interview.role,
            type: interview.type,
            question: currentQuestion.question,
            answer: trimmedAnswer,
            difficulty: currentQuestion.difficulty,
            topic: currentQuestion.topic,
        });


        // 2. Add the candidate's answer to conversation history.

        currentQuestion.userAnswer = trimmedAnswer;
        currentQuestion.feedback = feedback;

        interview.messages.push({
            role: "candidate",
            content: trimmedAnswer,
        });


        // 3. Ask the Interview Agent what should happen next.

        const nextQuestion = await interviewAgent({
            role: interview.role,
            type: interview.type,
            resume: interview.resumeSnapshot,
            useResume: interview.useResume,

            messages: interview.messages.map((message) => ({
                role: message.role,
                content: message.content,
            })),

            questions: interview.questions.map((question) => ({
                question: question.question,
                topic: question.topic,
                questionType: question.questionType,
            })),

            currentQuestionType: currentQuestion.questionType,
            currentTopic: interview.currentTopic,
            mainQuestionIndex: interview.mainQuestionIndex,
            followUpCount: interview.followUpCount,
            maxFollowUpsPerTopic: interview.maxFollowUpsPerTopic,

            feedback,
        });


        // 4. Enforce valid transitions on the server.

        const previousType = currentQuestion.questionType;
        let nextTopicIndex = interview.mainQuestionIndex;
        let nextFollowUpCount = interview.followUpCount;

        if (previousType === "intro") {
            if (
                nextQuestion.action !== "next-topic" ||
                nextQuestion.questionType !== "main"
            ) {
                throw new Error("Invalid transition after introduction");
            }

            nextTopicIndex = 0;
            nextFollowUpCount = 0;
        }

        else if (previousType === "closing") {
            if (nextQuestion.action !== "complete") {
                throw new Error("Closing question must complete the interview");
            }
        }

        else if (previousType === "main" || previousType === "follow-up") {
            if (nextQuestion.action === "follow-up") {
                if (
                    interview.followUpCount >= interview.maxFollowUpsPerTopic ||
                    nextQuestion.questionType !== "follow-up"
                ) {
                    throw new Error("Follow-up limit exceeded or invalid");
                }

                nextFollowUpCount = interview.followUpCount + 1;
            }

            else if (nextQuestion.action === "next-topic") {
                if (
                    interview.mainQuestionIndex >= 5 ||
                    nextQuestion.questionType !== "main"
                ) {
                    throw new Error("Invalid next-topic transition");
                }

                nextTopicIndex = interview.mainQuestionIndex + 1;
                nextFollowUpCount = 0;
            }

            else if (nextQuestion.action === "closing") {
                if (
                    interview.mainQuestionIndex !== 5 ||
                    nextQuestion.questionType !== "closing"
                ) {
                    throw new Error("Closing is only allowed after six topics");
                }

                nextFollowUpCount = 0;
            }

            else {
                throw new Error("Invalid interview progression action");
            }
        }

        else {
            throw new Error("Unknown current question type");
        }


        // 5. Generate the final report when the interview is complete.

        if (nextQuestion.action === "complete") {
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
                completed: true,
                feedback,
                report,
                status: interview.status,
            });
        }


        // 6. Update progression state.

        interview.mainQuestionIndex = nextTopicIndex;
        interview.followUpCount = nextFollowUpCount;

        interview.currentTopic =
            nextQuestion.topic || interview.currentTopic;


        // 7. Store the next interviewer question.

        interview.messages.push({
            role: "interviewer",
            content: nextQuestion.message,
        });

        interview.questions.push({
            question: nextQuestion.message,
            topic: interview.currentTopic,
            questionType: nextQuestion.questionType,
            difficulty: nextQuestion.difficulty,
        });

        interview.currentQuestion = interview.questions.length - 1;

        await interview.save();


        return res.status(200).json({
            success: true,
            completed: false,
            feedback,
            nextQuestion: nextQuestion.message,
            questionType: nextQuestion.questionType,
            difficulty: nextQuestion.difficulty,
            currentTopic: interview.currentTopic,
            mainQuestionIndex: interview.mainQuestionIndex,
            followUpCount: interview.followUpCount,
            currentQuestion: interview.currentQuestion,
            totalQuestions: interview.questions.length,
            status: interview.status,
        });

    } catch (error) {
        console.error("submitAnswer error:", error);

        return res.status(500).json({
            error: "Failed to submit answer",
            details: error.message,
        });
    }
};


// ========================================
// GET SINGLE INTERVIEW
// ========================================

export const getInterview = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        const { interviewId } = req.params;

        if (
            !userId ||
            !mongoose.Types.ObjectId.isValid(userId) ||
            !mongoose.Types.ObjectId.isValid(interviewId)
        ) {
            return res.status(400).json({
                error: "Invalid user or interview ID",
            });
        }

        const interview = await Interview.findOne({
            _id: interviewId,
            userId,
        });

        if (!interview) {
            return res.status(404).json({
                error: "Interview not found",
            });
        }

        return res.status(200).json({
            success: true,
            interview,
        });

    } catch (error) {
        console.error("getInterview error:", error);

        return res.status(500).json({
            error: "Failed to fetch interview",
        });
    }
};


// ========================================
// GET INTERVIEW HISTORY
// ========================================

export const getInterviewHistory = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];

        if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                error: "Invalid user ID",
            });
        }

        const interviews = await Interview.find({ userId })
            .select(
                "-questions.userAnswer -questions.feedback -messages -resumeSnapshot"
            )
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            total: interviews.length,
            interviews,
        });

    } catch (error) {
        console.error("getInterviewHistory error:", error);

        return res.status(500).json({
            error: "Failed to fetch interview history",
        });
    }
};
