import llm from "../config/llm.js"
import hrInterviewPrompt from "../prompts/hrinterviewPrompt.js"
import technicalInterviewPrompt from "../prompts/technicalinterviewPrompt.js"


export const interviewAgent = async(data) =>{
     try{
        const prompt = data.type?.toLowerCase() ==="hr" ? hrInterviewPrompt
        (data) : technicalInterviewPrompt(data)

        const response = await llm.invoke(prompt)
        const cleaned = response.content.replace(/```json/g,"")
        .replace(/```/g,"")
        .trim();
        return JSON.parse(cleaned)
     } catch(error){
        console.log("Error in interviewAgent:", error)
        throw new Error("Failed to process interview agent request")
     }
}