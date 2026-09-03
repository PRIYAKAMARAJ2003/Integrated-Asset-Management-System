import json
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parent.parent
TELEMETRY_FILE = PROJECT_ROOT / "static-data" / "telemetry.json"


def calculate_health_score(item):
    temperature = item["Temperature"]
    vibration = item["Vibration"]
    power = item["Power"]
    fuel = item["Fuel"]

    if temperature <= 70:
        temperature_score = 100
    elif temperature <= 80:
        temperature_score = 80
    elif temperature <= 90:
        temperature_score = 60
    else:
        temperature_score = 30

    if vibration <= 2:
        vibration_score = 100
    elif vibration <= 3:
        vibration_score = 80
    elif vibration <= 5:
        vibration_score = 60
    else:
        vibration_score = 30

    if power <= 75:
        power_score = 100
    elif power <= 85:
        power_score = 85
    elif power <= 95:
        power_score = 65
    else:
        power_score = 40

    if fuel >= 80:
        fuel_score = 100
    elif fuel >= 60:
        fuel_score = 85
    elif fuel >= 40:
        fuel_score = 65
    else:
        fuel_score = 40

    score = (
        temperature_score * 0.25
        + vibration_score * 0.30
        + power_score * 0.20
        + fuel_score * 0.25
    )

    return round(score, 2)


def calculate_predictive_data():
    with open(TELEMETRY_FILE, "r", encoding="utf-8") as file:
        telemetry = json.load(file)

    results = []

    for item in telemetry:

        health_score = calculate_health_score(item)

        if health_score >= 80:
            health_category = "Healthy"
        elif health_score >= 60:
            health_category = "Warning"
        else:
            health_category = "Critical"

        temperature_anomaly = item["Temperature"] > 80
        vibration_anomaly = item["Vibration"] > 4
        power_anomaly = item["Power"] > 90

        anomaly_count = sum(
            [
                temperature_anomaly,
                vibration_anomaly,
                power_anomaly
            ]
        )

        if anomaly_count >= 2:
            anomaly_status = "Anomaly"
        elif anomaly_count == 1:
            anomaly_status = "Warning"
        else:
            anomaly_status = "Normal"

        if health_score >= 90:
            rul_days = 180
        elif health_score >= 80:
            rul_days = 120
        elif health_score >= 70:
            rul_days = 90
        elif health_score >= 60:
            rul_days = 60
        elif health_score >= 50:
            rul_days = 30
        else:
            rul_days = 14

        if rul_days <= 14:
            failure_risk = "High"
            recommendation = (
                "Schedule immediate maintenance and inspect "
                "the equipment for mechanical or cooling issues."
            )
        elif rul_days <= 60:
            failure_risk = "Medium"
            recommendation = (
                "Schedule preventive maintenance and continue "
                "monitoring the asset."
            )
        else:
            failure_risk = "Low"
            recommendation = (
                "Continue normal monitoring and preventive "
                "maintenance."
            )

        results.append(
            {
                "AssetID": item["AssetID"],
                "AssetName": item["AssetName"],
                "Category": item["Category"],
                "Temperature": item["Temperature"],
                "Vibration": item["Vibration"],
                "Power": item["Power"],
                "Fuel": item["Fuel"],
                "Status": item["Status"],
                "HealthScore": health_score,
                "HealthCategory": health_category,
                "AnomalyStatus": anomaly_status,
                "AnomalyCount": anomaly_count,
                "RUL_Days": rul_days,
                "FailureRisk": failure_risk,
                "RecommendedAction": recommendation
            }
        )

    return results