import mongoose from "mongoose";

// Feedback Schema
const feedbackSchema = new mongoose.Schema(
    {
        score: {
            type: Number,
            default: 0,
        },
        correctness: {
            type: Number,
            default: 0,
        },
        communication: {
            type: Number,
            default: 0,
        },
        improvement: {
            type: Number,
            default: 0,
        },
        clarity: {
            type: Number,
            default: 0,
        },
        relevance: {
            type: Number,
            default: 0,
        },
        problemSolving: {
            type: Number,
            default: 0,
        },
        creativity: {
            type: Number,
            default: 0,
        },
        feedback:{
              type: String,
              default: [],
        },
        improvements: {
            type: [String],
            default: [],
        },
    },
    {
        _id: false,
    }
);

// Question Schema
const questionSchema = new mongoose.Schema(
    {
        question: {
            type: String,
            required: true,
        },
        userAnswer: {
            type: String,
            default: "",
        },
        difficulty: {
            type: String,
            enum: ["easy", "medium", "hard"],
            default: "medium",
        },
        timer: {
            type: Number,
            default: 0,
        },
        feedback: {
            type: feedbackSchema,
            default: () => ({}),
        },
    },
    {
        _id: false,
    }
);

// Interview Schema
const interviewSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        type: {
            type: String,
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
        currentQuestion: {
            type: Number,
            default: 0,
        },
        questions: {
            type: [questionSchema],
            default: [],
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
    {
        timestamps: true,
    }
);

const Interview = mongoose.model("Interview", interviewSchema);

export default Interview;