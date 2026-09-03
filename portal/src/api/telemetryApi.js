import { apiGet } from "./api";

export async function getTelemetry() {
    return await apiGet("/telemetry");
}