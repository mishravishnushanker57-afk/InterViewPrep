
import llm from "../config/llm.js";
import feedbackPrompt from "../prompts/feedbackPrompt.js";

export const feedbackAgent = async (data) => {
    try {
        const prompt = feedbackPrompt(data);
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

        const scoreFields = [
            "score",
            "correctness",
            "clarity",
            "relevance",
            "detail",
            "efficiency",
            "communication",
            "problemSolving",
            "creativity",
        ];

        for (const field of scoreFields) {
            if (
                typeof result[field] !== "number" ||
                result[field] < 0 ||
                result[field] > 100
            ) {
                throw new Error(`Invalid feedback score: ${field}`);
            }
        }

        const allowedQualities = [
            "poor",
            "average",
            "good",
            "excellent",
        ];

        if (
            typeof result.feedback !== "string" ||
            !Array.isArray(result.improvements) ||
            result.improvements.length !== 3 ||
            !allowedQualities.includes(result.answerQuality)
        ) {
            throw new Error("Invalid feedback agent output");
        }

        return result;

    } catch (error) {
        console.error("Error in feedbackAgent:", error);
        throw new Error("Failed to process feedback agent request");
    }
};
