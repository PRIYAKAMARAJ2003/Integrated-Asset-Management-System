import { getTelemetry } from "./telemetryApi";

export async function loadTelemetry() {
    try {
        const data = await getTelemetry();

        if (!Array.isArray(data)) {
            throw new Error("Invalid telemetry response.");
        }

        return {
            data,
            source: "api"
        };
    } catch (error) {
        console.error("Telemetry loading failed:", error);

        return {
            data: [],
            source: "error",
            error: error.message
        };
    }
}