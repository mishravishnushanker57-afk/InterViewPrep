import { Annotation } from "@langchain/langgraph";



const InterviewState = Annotation.Root({
    action: Annotation(),
    type: Annotation(),
    questions: Annotation(),
    role: Annotation(),
    resume: Annotation(),
    currentQuestion: Annotation(),
    difficulty: Annotation(),
    timer: Annotation(),
    feedback: Annotation(),
    useResume: Annotation(),
    report: Annotation(),
    completed: Annotation(),
})

export default InterviewState