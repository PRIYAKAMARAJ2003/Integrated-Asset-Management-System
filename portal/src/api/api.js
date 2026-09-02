const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:7071/api";


export async function apiGet(endpoint) {

    const url = `${API_BASE_URL}${endpoint}`;

    console.log("API GET:", url);

    const response = await fetch(url, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {

        throw new Error(
            `API request failed: ${response.status} ${response.statusText}`
        );

    }

    return await response.json();
}