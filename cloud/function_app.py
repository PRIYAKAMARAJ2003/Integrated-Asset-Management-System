import json
import logging

import azure.functions as func

from storage.blob_storage import BlobStorage


app = func.FunctionApp()


@app.function_name(name="ProcessTelemetry")
@app.event_hub_message_trigger(
    arg_name="event",
    event_hub_name="messages/events",
    connection="IOTHUB_CONNECTION"
)
def process_telemetry(event: func.EventHubEvent):

    try:

        body = event.get_body().decode("utf-8")

        logging.info(
            "Telemetry Received: %s",
            body
        )

        data = json.loads(body)

        blob = BlobStorage()

        blob.upload_sensor_data(data)

        logging.info(
            "Telemetry successfully saved to Blob Storage"
        )

    except Exception as ex:

        logging.exception(
            "Error processing telemetry: %s",
            ex
        )
        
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