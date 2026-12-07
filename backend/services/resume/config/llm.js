import { ChatGroq } from "@langchain/groq"
import dotenv from "dotenv"
 
dotenv.config();

const llm = new ChatGroq({
    model: "llama-3.3-70b-versatile",
    temperature: 0.2,
    maxTokens: 2800,
    maxRetries: 3,
    // other params...
})
export default llm