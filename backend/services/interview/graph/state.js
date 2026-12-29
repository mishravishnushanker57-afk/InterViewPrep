
import { Annotation } from "@langchain/langgraph";

const InterviewState = Annotation.Root({

    // Candidate details
    user: Annotation(),
    role: Annotation(),
    type: Annotation(),
    resume: Annotation(),
    useResume: Annotation(),

    // Conversation
    messages: Annotation(),
    questions: Annotation(),
    currentQuestion: Annotation(),
    userAnswer: Annotation(),

    // Adaptive progression
    currentTopic: Annotation(),
    mainQuestionIndex: Annotation(),
    followUpCount: Annotation(),
    maxFollowUpsPerTopic: Annotation(),
    difficulty: Annotation(),

    // Evaluation
    feedback: Annotation(),
    report: Annotation(),

    // Control
    action: Annotation(),
    completed: Annotation(),
});

export default InterviewState;
