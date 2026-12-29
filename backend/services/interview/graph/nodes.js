
import { interviewAgent } from "../agents/interview.agent.js";
import { feedbackAgent } from "../agents/feedback.agent.js";
import { summaryAgent } from "../agents/summary.agent.js";

export const feedbackNode = async (state) => {
    const current = state.questions[state.currentQuestion];

    const feedback = await feedbackAgent({
        role: state.role,
        type: state.type,
        question: current.question,
        answer: state.userAnswer,
        difficulty: current.difficulty,
        topic: current.topic,
    });

    return { feedback };
};

export const interviewNode = async (state) => {
    const result = await interviewAgent({
        role: state.role,
        type: state.type,
        resume: state.resume,
        useResume: state.useResume,
        messages: state.messages,
        currentTopic: state.currentTopic,
        mainQuestionIndex: state.mainQuestionIndex,
        followUpCount: state.followUpCount,
        maxFollowUpsPerTopic: state.maxFollowUpsPerTopic,
        feedback: state.feedback,
    });

    return {
        action: result.action,
        nextQuestion: result.message,
        currentTopic: result.topic || state.currentTopic,
        mainQuestionIndex: result.mainQuestionIndex,
        followUpCount: result.followUpCount,
        difficulty: result.difficulty,
        completed: result.completed,
    };
};

export const summaryNode = async (state) => {
    const report = await summaryAgent({
        role: state.role,
        type: state.type,
        questions: state.questions,
    });

    return {
        report,
        completed: true,
    };
};
