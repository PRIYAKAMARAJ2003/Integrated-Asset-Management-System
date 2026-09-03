import json
import os

from google import genai


def generate_ai_prediction(asset):
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise Exception(
            "GEMINI_API_KEY environment variable is not configured."
        )

    client = genai.Client(api_key=api_key)

    prompt = f"""
You are an industrial asset predictive maintenance assistant.

Analyze the following asset information.

Asset ID: {asset["AssetID"]}
Asset Name: {asset["AssetName"]}
Category: {asset["Category"]}

Temperature: {asset["Temperature"]}
Vibration: {asset["Vibration"]}
Power: {asset["Power"]}
Fuel: {asset["Fuel"]}

Health Score: {asset["HealthScore"]}
Health Category: {asset["HealthCategory"]}
Anomaly Status: {asset["AnomalyStatus"]}
Anomaly Count: {asset["AnomalyCount"]}
Remaining Useful Life: {asset["RUL_Days"]} days
Failure Risk: {asset["FailureRisk"]}
Existing Recommended Action: {asset["RecommendedAction"]}

Return ONLY valid JSON using exactly this structure:

{{
    "risk_level": "Low | Medium | High",
    "predicted_failure_window": "string",
    "recommended_action": "string",
    "confidence_score": 0.0,
    "narrative_summary": "string"
}}

Do not include markdown.
Do not include ```json.
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    text = response.text.strip()

    if text.startswith("```"):
        text = text.replace("```json", "")
        text = text.replace("```", "")
        text = text.strip()

    result = json.loads(text)

    return result