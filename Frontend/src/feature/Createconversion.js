import api from "../../utils/axios";

export const createConversion = async () => {

    try {
        const { data } = await api.post("/chat/create-conversations");
        return data;
    } catch (error) {
        console.error("Error creating conversion:", error);
        return[];
    }
}