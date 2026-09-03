import { loadPredictiveData } from "./predictiveService";

export async function loadAlerts() {
    const result = await loadPredictiveData();

    const alerts = [];

    result.data.forEach((asset) => {

        // Temperature alert
        if (Number(asset.Temperature) > 80) {
            alerts.push({
                id: `${asset.AssetID}-TEMP`,
                assetId: asset.AssetID,
                assetName: asset.AssetName,
                type: "Temperature",
                severity:
                    Number(asset.Temperature) > 85
                        ? "Critical"
                        : "Warning",
                message: `Temperature is ${asset.Temperature}.`,
                value: asset.Temperature
            });
        }

        // Vibration alert
        if (Number(asset.Vibration) > 4) {
            alerts.push({
                id: `${asset.AssetID}-VIB`,
                assetId: asset.AssetID,
                assetName: asset.AssetName,
                type: "Vibration",
                severity:
                    Number(asset.Vibration) > 5
                        ? "Critical"
                        : "Warning",
                message: `Vibration level is ${asset.Vibration}.`,
                value: asset.Vibration
            });
        }

        // Power alert
        if (Number(asset.Power) > 90) {
            alerts.push({
                id: `${asset.AssetID}-POWER`,
                assetId: asset.AssetID,
                assetName: asset.AssetName,
                type: "Power",
                severity: "Warning",
                message: `Power consumption is ${asset.Power}.`,
                value: asset.Power
            });
        }

        // Predictive risk alert
        if (asset.FailureRisk === "High") {
            alerts.push({
                id: `${asset.AssetID}-RISK`,
                assetId: asset.AssetID,
                assetName: asset.AssetName,
                type: "Predictive Failure Risk",
                severity: "Critical",
                message:
                    "AI predictive analysis indicates a high failure risk.",
                value: asset.RUL_Days
            });
        }

        // Anomaly alert
        if (asset.AnomalyStatus === "Anomaly") {
            alerts.push({
                id: `${asset.AssetID}-ANOMALY`,
                assetId: asset.AssetID,
                assetName: asset.AssetName,
                type: "Anomaly",
                severity: "Critical",
                message:
                    "Multiple abnormal sensor readings detected.",
                value: asset.AnomalyCount
            });
        }
    });

    return {
        data: alerts,
        source: result.source
    };
}