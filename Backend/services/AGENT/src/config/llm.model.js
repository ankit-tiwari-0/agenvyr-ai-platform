import { ChatGroq } from "@langchain/groq";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const getGroqModel = () => new ChatGroq({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
});

const getGoogleGenAI = () => new ChatGoogleGenerativeAI({
    model: "gemini-3.8-flash",
    temperature: 0,
});

export const getLLMModel = (agent) => {
    switch (agent) {
        case "chatAgent":
            return getGroqModel();

        case "searchAgent":
            return getGroqModel();

        case "codingAgent":
            return getGoogleGenAI();

        default:
            return getGroqModel();
    }
};