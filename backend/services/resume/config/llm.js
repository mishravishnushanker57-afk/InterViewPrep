import { ChatGroq } from "@langchain/groq"
import dotenv from "dotenv"
 
dotenv.config();

const llm = new ChatGroq({
    model: "qwen/qwen3.8-27b",
    temperature: 0.2,
    maxTokens: 2200,
    maxRetries: 3,
    // other params...
})
export default llm