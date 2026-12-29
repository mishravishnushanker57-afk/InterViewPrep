
import llm from "../config/llm.js";
import adaptiveInterviewPrompt from "../prompts/adaptiveInterviewPrompt.js";

export const interviewAgent = async (data) => {
    try {
        const prompt = adaptiveInterviewPrompt(data);
        const response = await llm.invoke(prompt);

        let content = response.content;

        if (Array.isArray(content)) {
            content = content.map((item) => item.text || "").join("");
        }

        if (typeof content !== "string") {
            throw new Error("Invalid LLM response format");
        }

        const cleaned = content
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        const result = JSON.parse(cleaned);

        const allowedActions = [
            "start",
            "follow-up",
            "next-topic",
            "closing",
            "complete",
        ];

        const allowedQuestionTypes = [
            "intro",
            "main",
            "follow-up",
            "closing",
        ];

        const allowedDifficulties = ["easy", "medium", "hard"];

        if (!allowedActions.includes(result.action)) {
            throw new Error("Invalid interview action");
        }

        if (result.action !== "complete") {
            if (
                typeof result.message !== "string" ||
                !result.message.trim() ||
                !allowedQuestionTypes.includes(result.questionType) ||
                !allowedDifficulties.includes(result.difficulty) ||
                typeof result.topic !== "string"
            ) {
                throw new Error("Invalid interview question");
            }
        }

        if (
            !Number.isInteger(result.mainQuestionIndex) ||
            result.mainQuestionIndex < 0 ||
            result.mainQuestionIndex > 5 ||
            !Number.isInteger(result.followUpCount) ||
            result.followUpCount < 0
        ) {
            throw new Error("Invalid interview progression");
        }

        return result;

    } catch (error) {
        console.error("Error in interviewAgent:", error);
        throw new Error("Failed to process interview agent request");
    }
};
