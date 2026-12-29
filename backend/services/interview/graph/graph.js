
import { StateGraph, END } from "@langchain/langgraph";
import InterviewState from "./state.js";

import {
    feedbackNode,
    interviewNode,
    summaryNode,
} from "./nodes.js";

const workflow = new StateGraph(InterviewState)
    .addNode("feedback", feedbackNode)
    .addNode("interview", interviewNode)
    .addNode("summary", summaryNode)

    .addEdge("__start__", "feedback")

    .addEdge("feedback", "interview")

    .addConditionalEdges(
        "interview",
        (state) =>
            state.action === "complete" ? "summary" : END,
        {
            summary: "summary",
            [END]: END,
        }
    )

    .addEdge("summary", END);

const interviewGraph = workflow.compile();

export default interviewGraph;
