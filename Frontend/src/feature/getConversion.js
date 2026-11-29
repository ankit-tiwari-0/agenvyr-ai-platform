import api from "../../utils/axios";

export const getConversion = async () => {

    try {
        const { data } = await api.post("/chat/get-conversations");
        console.log(data);
        return data;
    } catch (error) {
        console.error("Error creating conversion:", error);
    }
}