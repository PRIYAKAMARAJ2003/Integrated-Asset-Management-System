import { apiGet } from "./api";


export async function getAssets() {

    try {

        const response = await apiGet("/assets");

        return response;

    } catch (error) {

        console.error("Failed to retrieve assets:", error);

        throw error;

    }

}