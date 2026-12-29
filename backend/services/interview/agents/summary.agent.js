
import llm from "../config/llm.js";
import summaryPrompt from "../prompts/summaryPrompt.js";

export const summaryAgent = async (data) => {
    try {
        const prompt = summaryPrompt(data);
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

        if (
            typeof result.overallScore !== "number" ||
            result.overallScore < 0 ||
            result.overallScore > 100 ||
            !Array.isArray(result.strengths) ||
            !Array.isArray(result.weaknesses) ||
            !Array.isArray(result.recommendations) ||
            typeof result.summary !== "string"
        ) {
            throw new Error("Invalid summary agent output");
        }

        return result;

    } catch (error) {
        console.error("Error in summaryAgent:", error);
        throw new Error("Failed to generate interview summary");
    }
};
