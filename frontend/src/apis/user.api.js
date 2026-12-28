
import api from "../utils/axios";

export const getCurrentUser = async () => {
    try {
        const response = await api.get("/api/me");
        return response.data;

    } catch (err) {
        console.error("GET CURRENT USER ERROR:", err);
        return null;
    }
};

export const useCoins = async (data) => {
    try {
        const response = await api.post(
            "/api/auth/use-coins",
            data
        );

        return response.data;

    } catch (err) {
        console.error("USE COINS ERROR:", err);
        throw err;
    }
};
