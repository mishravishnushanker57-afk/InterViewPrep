
import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
    {
        score: { type: Number, default: 0 },
        correctness: { type: Number, default: 0 },
        clarity: { type: Number, default: 0 },
        relevance: { type: Number, default: 0 },
        detail: { type: Number, default: 0 },
        efficiency: { type: Number, default: 0 },
        communication: { type: Number, default: 0 },
        problemSolving: { type: Number, default: 0 },
        creativity: { type: Number, default: 0 },
        feedback: { type: String, default: "" },
        improvements: { type: [String], default: [] },
        answerQuality: {
            type: String,
            enum: ["poor", "average", "good", "excellent"],
            default: "average",
        },
    },
    { _id: false }
);

const questionSchema = new mongoose.Schema(
    {
        question: { type: String, required: true },
        userAnswer: { type: String, default: "" },
        topic: { type: String, default: "" },
        questionType: {
            type: String,
            enum: ["intro", "main", "follow-up", "closing"],
            default: "main",
        },
        difficulty: {
            type: String,
            enum: ["easy", "medium", "hard"],
            default: "medium",
        },
        timer: { type: Number, default: 0 },
        feedback: {
            type: feedbackSchema,
            default: () => ({}),
        },
    },
    { _id: false }
);

const messageSchema = new mongoose.Schema(
    {
        role: {
            type: String,
            enum: ["interviewer", "candidate"],
            required: true,
        },
        content: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
    },
    { _id: false }
);

const interviewSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        type: {
            type: String,
            enum: ["hr", "technical"],
            required: true,
        },

        role: {
            type: String,
            required: true,
        },

        userResume: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Resume",
        },

        // Snapshot keeps resume context available during the interview.
        resumeSnapshot: {
            type: mongoose.Schema.Types.Mixed,
            default: null,
        },

        useResume: {
            type: Boolean,
            default: false,
        },

        currentQuestion: {
            type: Number,
            default: 0,
        },

        questions: {
            type: [questionSchema],
            default: [],
        },

        messages: {
            type: [messageSchema],
            default: [],
        },

        currentTopic: {
            type: String,
            default: "",
        },

        // Active topic index: 0 to 5.
        mainQuestionIndex: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },

        followUpCount: {
            type: Number,
            default: 0,
            min: 0,
        },

        maxFollowUpsPerTopic: {
            type: Number,
            default: 3,
        },

        overallScore: {
            type: Number,
            default: 0,
        },

        strengths: {
            type: [String],
            default: [],
        },

        weaknesses: {
            type: [String],
            default: [],
        },

        recommendations: {
            type: [String],
            default: [],
        },

        summary: {
            type: String,
            default: "",
        },

        status: {
            type: String,
            enum: ["pending", "in-progress", "completed", "cancelled"],
            default: "pending",
        },
    },
    { timestamps: true }
);

const Interview = mongoose.model("Interview", interviewSchema);

export default Interview;
