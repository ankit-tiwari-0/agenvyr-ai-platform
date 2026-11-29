import api from "../../utils/axios";

export const getConversion = async () => {

    try {
        const { data } = await api.post("/chat/get-conversations");
        return data;
    } catch (error) {
        console.error("Error creating conversion:", error);
        return [];
    }
}