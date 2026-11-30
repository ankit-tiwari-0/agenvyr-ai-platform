import api from "../../utils/axios";

export const getConversion = async () => {
  try {
    const { data } = await api.get("/chat/get-conversations");
    return data;
  } catch (error) {
    console.error("Error fetching conversations:", error);
    return [];
  }
};