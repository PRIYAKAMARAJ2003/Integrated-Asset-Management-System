import { apiGet } from "./api";

export async function getPredictiveData() {
    try {
        const response = await apiGet("/predictive");

        if (Array.isArray(response)) {
            return response;
        }

        if (response && Array.isArray(response.data)) {
            return response.data;
        }

        throw new Error("Invalid predictive API response format.");
    } catch (error) {
        console.error("Failed to retrieve predictive data:", error);
        throw error;
    }
}