import api from "../../utils/axios";

const logout = async () => {
  try {
    const { data } = await api.get("/auth/logout");
    return data;
  } catch (error) {
    console.error("Logout failed:", error.response?.data || error.message);
    throw error;
  }
};

export default logout;