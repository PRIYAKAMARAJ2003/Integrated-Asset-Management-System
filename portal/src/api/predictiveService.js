import { getPredictiveData } from "./predictiveApi";

export async function loadPredictiveData() {
    try {
        const data = await getPredictiveData();

        if (!Array.isArray(data)) {
            throw new Error("Predictive data must be an array.");
        }

        return {
            data,
            source: "api"
        };
    } catch (error) {
        console.error("Unable to load predictive data:", error);

        return {
            data: [],
            source: "error",
            error: error.message
        };
    }
}