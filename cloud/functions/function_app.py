import json
import logging

import azure.functions as func

from cloud.storage.blob_storage import BlobStorage

app = func.FunctionApp()

blob = BlobStorage()


@app.function_name(name="ProcessTelemetry")
@app.event_hub_message_trigger(
    arg_name="event",
    event_hub_name="messages/events",
    connection="IOTHUB_CONNECTION"
)
def process_telemetry(event: func.EventHubEvent):

    try:

        body = event.get_body().decode("utf-8")

        data = json.loads(body)

        logging.info("Telemetry Received")

        blob.upload_sensor_data(data)

        logging.info("Saved to Blob Storage")

    except Exception as ex:

        logging.error(ex)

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