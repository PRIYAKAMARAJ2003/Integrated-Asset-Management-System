import { apiGet } from "./api";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:7071/api";

export async function getAIAnalysis(assetId) {
    const response = await fetch(
        `${API_BASE_URL}/ai/predict`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                AssetID: assetId
            })
        }
    );

    if (!response.ok) {
        const errorBody = await response.text();

        throw new Error(
            errorBody ||
                `AI request failed: ${response.status}`
        );
    }

    return await response.json();
}