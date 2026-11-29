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



export const getLLMModel = (agent) => {
    switch (agent) {
        case "chatAgent":
            return groq;
        case "searchAgent":
            return groq;
        case "codingAgent":
            return googleGenAI;    
        default:
            return groq;
    }
};

