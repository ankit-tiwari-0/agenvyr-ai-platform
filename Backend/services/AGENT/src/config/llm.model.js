import { ChatGroq } from "@langchain/groq";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"


const groq = new ChatGroq({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
});

const googleGenAI = new ChatGoogleGenerativeAI({
        model: "gemini-3.8-flash",
         temperature: 0,
});

