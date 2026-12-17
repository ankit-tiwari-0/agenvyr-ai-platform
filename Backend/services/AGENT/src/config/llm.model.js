import { ChatGroq } from "@langchain/groq";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const getGroqModel = () => new ChatGroq({
    model: "openai/gpt-oss-120b",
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