import graph from "../graph/graph.js";
import axios from "axios";

export const agent = async(req, res) => {
    try {
        const { prompt,conversationId } = req.body;
        await axios.post(`${process.env.CHAT_SERVICE_URl}/save-message`, {
            conversationId, role:"user", content:prompt

        })
        const result = await graph.invoke({
            prompt,conversationId
        });
        const response = result.aiResponse;
        await axios.post(`${process.env.CHAT_SERVICE_URl}/save-message`, {
            conversationId, role:"assistant", content:response

        })
        return res.status(200).json({ message: "Agent response", response });
        
    } catch (error) {
        console.error("Error in agent controller:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}