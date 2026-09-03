import json
import logging

import azure.functions as func

from database import get_assets
from ai_service import generate_ai_prediction
from predictive import calculate_predictive_data


app = func.FunctionApp()


# ============================================================
# HTTP API - GET ASSETS
# ============================================================

@app.route(
    route="assets",
    methods=["GET"],
    auth_level=func.AuthLevel.ANONYMOUS
)
def get_assets_api(req: func.HttpRequest) -> func.HttpResponse:

    logging.info("Assets API request received.")

    try:

        # Retrieve assets from SQLite database
        assets = get_assets()

        logging.info(
            "Retrieved %s assets from SQLite database.",
            len(assets)
        )

        return func.HttpResponse(
            json.dumps(assets),
            status_code=200,
            mimetype="application/json"
        )

    except Exception as ex:

        logging.exception(
            "Error retrieving assets from database."
        )

        return func.HttpResponse(
            json.dumps({
                "error": str(ex)
            }),
            status_code=500,
            mimetype="application/json"
        )


@app.route(
    route="predictive",
    methods=["GET"],
    auth_level=func.AuthLevel.ANONYMOUS
)
def get_predictive_data(req: func.HttpRequest) -> func.HttpResponse:

    try:
        data = calculate_predictive_data()

        return func.HttpResponse(
            json.dumps(data),
            status_code=200,
            mimetype="application/json"
        )

    except Exception as ex:

        logging.exception("Predictive API failed.")

        return func.HttpResponse(
            json.dumps({
                "error": str(ex)
            }),
            status_code=500,
            mimetype="application/json"
        )

@app.route(
    route="ai/predict",
    methods=["POST"],
    auth_level=func.AuthLevel.ANONYMOUS
)
def ai_predict(req: func.HttpRequest) -> func.HttpResponse:

    logging.info("AI prediction request received.")

    try:
        body = req.get_json()

        asset_id = body.get("AssetID")

        if not asset_id:
            return func.HttpResponse(
                json.dumps({
                    "error": "AssetID is required."
                }),
                status_code=400,
                mimetype="application/json"
            )

        predictive_data = calculate_predictive_data()

        asset = next(
            (
                item
                for item in predictive_data
                if item["AssetID"] == asset_id
            ),
            None
        )

        if asset is None:
            return func.HttpResponse(
                json.dumps({
                    "error": f"Asset {asset_id} was not found."
                }),
                status_code=404,
                mimetype="application/json"
            )

        ai_result = generate_ai_prediction(asset)

        result = {
            "AssetID": asset["AssetID"],
            "AssetName": asset["AssetName"],
            "predictive_data": asset,
            "ai_analysis": ai_result
        }

        return func.HttpResponse(
            json.dumps(result),
            status_code=200,
            mimetype="application/json"
        )

    except Exception as ex:

        logging.exception(
            "AI prediction failed."
        )

        return func.HttpResponse(
            json.dumps({
                "error": str(ex)
            }),
            status_code=500,
            mimetype="application/json"
        )
    
# import json
# import logging

# import azure.functions as func

# from storage.blob_storage import BlobStorage


# app = func.FunctionApp()


# # ============================================================
# # HTTP API - GET ASSETS
# # ============================================================

# @app.route(
#     route="assets",
#     methods=["GET"],
#     auth_level=func.AuthLevel.ANONYMOUS
# )
# def get_assets(req: func.HttpRequest) -> func.HttpResponse:

#     logging.info("Assets API request received.")

#     try:

#         # Temporary asset data for API testing.
#         # We will connect this to the actual database later.

#         assets = [
#             {
#                 "AssetID": "A001",
#                 "AssetName": "CNC Machine",
#                 "Category": "Machinery"
#             },
#             {
#                 "AssetID": "A002",
#                 "AssetName": "Delivery Vehicle",
#                 "Category": "Vehicle"
#             },
#             {
#                 "AssetID": "A003",
#                 "AssetName": "Server Rack",
#                 "Category": "IT Equipment"
#             },
#             {
#                 "AssetID": "A004",
#                 "AssetName": "HVAC Unit",
#                 "Category": "Facility"
#             }
#         ]

#         return func.HttpResponse(
#             json.dumps(assets),
#             status_code=200,
#             mimetype="application/json"
#         )

#     except Exception as ex:

#         logging.exception(
#             "Error retrieving assets."
#         )

#         return func.HttpResponse(
#             json.dumps({
#                 "error": str(ex)
#             }),
#             status_code=500,
#             mimetype="application/json"
#         )


# # ============================================================
# # EVENT HUB TRIGGER - PROCESS TELEMETRY
# # ============================================================

# @app.function_name(name="ProcessTelemetry")
# @app.event_hub_message_trigger(
#     arg_name="event",
#     event_hub_name="messages/events",
#     connection="IOTHUB_CONNECTION"
# )
# def process_telemetry(event: func.EventHubEvent):

#     try:

#         body = event.get_body().decode("utf-8")

#         logging.info(
#             "Telemetry Received: %s",
#             body
#         )

#         data = json.loads(body)

#         blob = BlobStorage()

#         blob.upload_sensor_data(data)

#         logging.info(
#             "Telemetry successfully saved to Blob Storage"
#         )

#     except Exception as ex:

#         logging.exception(
#             "Error processing telemetry: %s",
#             ex
#         )

# import json
# import logging

# import azure.functions as func

# from storage.blob_storage import BlobStorage


# app = func.FunctionApp()


# @app.function_name(name="ProcessTelemetry")
# @app.event_hub_message_trigger(
#     arg_name="event",
#     event_hub_name="messages/events",
#     connection="IOTHUB_CONNECTION"
# )
# def process_telemetry(event: func.EventHubEvent):

#     try:

#         body = event.get_body().decode("utf-8")

#         logging.info(
#             "Telemetry Received: %s",
#             body
#         )

#         data = json.loads(body)

#         blob = BlobStorage()

#         blob.upload_sensor_data(data)

#         logging.info(
#             "Telemetry successfully saved to Blob Storage"
#         )

#     except Exception as ex:

#         logging.exception(
#             "Error processing telemetry: %s",
#             ex
#         )
        
# import json
# import logging

# import azure.functions as func

# from storage.blob_storage import BlobStorage


# # ============================================================
# # FUNCTION APP
# # ============================================================

# app = func.FunctionApp()


# # ============================================================
# # BLOB STORAGE
# # ============================================================

# blob = BlobStorage()


# # ============================================================
# # EXISTING TELEMETRY FUNCTION
# # ============================================================

# @app.function_name(name="ProcessTelemetry")
# @app.event_hub_message_trigger(
#     arg_name="event",
#     event_hub_name="messages/events",
#     connection="IOTHUB_CONNECTION"
# )
# def process_telemetry(
#     event: func.EventHubEvent
# ):

#     try:

#         body = event.get_body().decode(
#             "utf-8"
#         )

#         data = json.loads(body)

#         logging.info(
#             "Telemetry Received"
#         )

#         blob.upload_sensor_data(
#             data
#         )

#         logging.info(
#             "Saved to Blob Storage"
#         )

#     except Exception as ex:

#         logging.error(
#             f"Telemetry processing failed: {ex}"
#         )

#         raise


# # ============================================================
# # HEALTH CHECK API
# # ============================================================

# @app.function_name(name="HealthCheck")
# @app.route(
#     route="health",
#     methods=["GET"],
#     auth_level=func.AuthLevel.ANONYMOUS
# )
# def health_check(
#     req: func.HttpRequest
# ) -> func.HttpResponse:

#     response = {
#         "status": "success",
#         "service": "Integrated Asset Management API",
#         "message": "API is running"
#     }

#     return func.HttpResponse(
#         json.dumps(response),
#         mimetype="application/json",
#         status_code=200
#     )


# # ============================================================
# # ASSET ANALYTICS API
# # ============================================================

# @app.function_name(name="GetAssetAnalytics")
# @app.route(
#     route="assets",
#     methods=["GET"],
#     auth_level=func.AuthLevel.ANONYMOUS
# )
# def get_asset_analytics(
#     req: func.HttpRequest
# ) -> func.HttpResponse:

#     try:

#         logging.info(
#             "Asset analytics request received."
#         )

#         # ----------------------------------------------------
#         # Temporary response
#         #
#         # This is intentionally a working API contract first.
#         # We will replace this list with the Databricks
#         # analytics output after the Databricks pipeline
#         # has been validated.
#         # ----------------------------------------------------

#         assets = [

#             {
#                 "AssetID": "A001",
#                 "HealthScore": 87.5,
#                 "HealthCategory": "Healthy",
#                 "PredictedRUL": 21.5,
#                 "RULStatus": "Normal",
#                 "IsAnomaly": 0,
#                 "FailureScenario": "None",
#                 "AnomalySeverity": "Normal"
#             },

#             {
#                 "AssetID": "A002",
#                 "HealthScore": 68.2,
#                 "HealthCategory": "Warning",
#                 "PredictedRUL": 12.4,
#                 "RULStatus": "Monitor",
#                 "IsAnomaly": 0,
#                 "FailureScenario": "None",
#                 "AnomalySeverity": "Normal"
#             },

#             {
#                 "AssetID": "A003",
#                 "HealthScore": 42.7,
#                 "HealthCategory": "At Risk",
#                 "PredictedRUL": 6.1,
#                 "RULStatus": "High Priority",
#                 "IsAnomaly": 1,
#                 "FailureScenario": "Bearing Wear",
#                 "AnomalySeverity": "Warning"
#             }

#         ]

#         response = {
#             "status": "success",
#             "count": len(assets),
#             "data": assets
#         }

#         return func.HttpResponse(
#             json.dumps(response),
#             mimetype="application/json",
#             status_code=200
#         )

#     except Exception as ex:

#         logging.error(
#             f"Asset analytics API failed: {ex}"
#         )

#         error_response = {
#             "status": "error",
#             "message": "Unable to retrieve asset analytics."
#         }

#         return func.HttpResponse(
#             json.dumps(error_response),
#             mimetype="application/json",
#             status_code=500
#         )


# import json
# import logging

# import azure.functions as func

# from cloud.storage.blob_storage import BlobStorage

# app = func.FunctionApp()

# blob = BlobStorage()


# @app.function_name(name="ProcessTelemetry")
# @app.event_hub_message_trigger(
#     arg_name="event",
#     event_hub_name="messages/events",
#     connection="IOTHUB_CONNECTION"
# )
# def process_telemetry(event: func.EventHubEvent):

#     try:

#         body = event.get_body().decode("utf-8")

#         data = json.loads(body)

#         logging.info("Telemetry Received")

#         blob.upload_sensor_data(data)

#         logging.info("Saved to Blob Storage")

#     except Exception as ex:

#         logging.error(ex)

# import azure.functions as func
# import logging
# import json

# app = func.FunctionApp()


# @app.function_name(name="ProcessTelemetry")
# @app.event_hub_message_trigger(
#     arg_name="event",
#     event_hub_name="messages/events",
#     connection="IOTHUB_CONNECTION"
# )
# def process_telemetry(event: func.EventHubEvent):

#     body = event.get_body().decode("utf-8")

#     data = json.loads(body)

#     logging.info("Telemetry Received")

#     logging.info(data)

#     print(data)