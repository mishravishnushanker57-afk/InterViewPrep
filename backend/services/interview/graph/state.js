
import { Annotation } from "@langchain/langgraph";

const InterviewState = Annotation.Root({

    // Candidate information
    user: Annotation(),
    role: Annotation(),
    type: Annotation(),
    resume: Annotation(),
    useResume: Annotation(),

    // Interview configuration
    questions: Annotation(),
    currentQuestion: Annotation(),
    difficulty: Annotation(),
    timer: Annotation(),

    // Conversation
    messages: Annotation(),
    userAnswer: Annotation(),
    followUps: Annotation(),

    // Evaluation
    feedback: Annotation(),
    report: Annotation(),

    // Workflow control
    action: Annotation(),
    completed: Annotation(),
});

export default InterviewState;
