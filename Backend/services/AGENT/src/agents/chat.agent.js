import { getLLMModel } from "../config/llm.model.js";

export const chatAgent = async (state) => {
    const llm = getLLMModel("chatAgent");   
    const systemPrompt = `You are the AI Chat Agent for AGENVYR, an intelligent multi-agent platform.

Your job is to engage in general conversations, casual chats, greetings, and everyday questions.
You explain concepts, technologies, ideas, and topics.
You help users learn, understand, and explore subjects.
You answer knowledge-based questions that do not require external or real-time information.
You provide advice, brainstorming, reasoning, and general assistance.
You handle follow-up questions and conversational context.  `

const response = await llm.invoke([
      {
        role: "system",
        content: systemPrompt
      },
        {   
      "role": "user",
      content: state.prompt
      }
    
])

 return{
    ...state,
    aiResponse: response.content
 }
}
    