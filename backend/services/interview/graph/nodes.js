
import { interviewAgent } from "../agents/interview.agent.js";
import { feedbackAgent } from "../agents/feedback.agent.js";
import { summaryAgent } from "../agents/summary.agent.js";

// 1. Generate interview questions
export async function interviewNode(state) {

    const questions = await interviewAgent({
        user: state.user,
        role: state.role,
        resume: state.resume,
        useResume: state.useResume,
        type: state.type,
    });

    return {
        questions,
        currentQuestion: 0,
        completed: false,
    };
}

// 2. Evaluate user's answer
export async function feedbackNode(state) {

    const feedback = await feedbackAgent({
        role: state.role,
        type: state.type,
        question: state.currentQuestion,
        userAnswer: state.userAnswer,
        resume: state.resume,
    });

    return {
        feedback,
    };
}

// 3. Generate final interview report
export async function summaryNode(state) {

    const report = await summaryAgent({
        role: state.role,
        type: state.type,
        questions: state.questions,
        feedback: state.feedback,
        resume: state.resume,
    });

    return {
        report,
        completed: true,
    };
}
