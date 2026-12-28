import InterviewState from "./state.js";
import { interviewNode } from "./nodes.js";
import { StateGraph, START, END } from "@langchain/langgraph";
import { interviewAgent } from "../agents/interview.agent.js";  
import { feedbackAgent } from "../agents/feedback.agent.js";

function router(state){
    switch (state.action){
        case "start":
            return "interviewAgent";
            case "feedback":
            return "feedbackAgent";
            default: return END;
    }
}

function feedbackRouter(state){
    if(state.completed){
        return "summaryAgent";
    }
}

const interviewGraph = new StateGraph(InterviewState)
    .addNode("interviewAgent" , interviewNode)
    .addNode("feedbackAgent", feedbackNode)
    .addNode("summaryAgent" , summaryNode )
     
    .addConditionalEdges(START,
        router,{
            interviewAgent : "interviewAgent",
            feedbackAgent: "feedbackAgent"
        }
    )

    .addEdge("interviewAgent", END)
    .addConditionalEdges("feedbackAgent", feedbackRouter, {
        summaryAgent: "summaryAgent",
        [END]: END
    }
    .addEdge("summaryAgent", END)

);
   

const graph = interviewGraph.compile();

export default graph;
