import os


STORAGE_CONNECTION_STRING = os.environ.get(
    "STORAGE_CONNECTION_STRING"
)

BLOB_CONTAINER = os.environ.get(
    "BLOB_CONTAINER",
    "iot-telemetry"
)

# import os


# STORAGE_CONNECTION_STRING = os.getenv(
#     "STORAGE_CONNECTION_STRING"
# )

# BLOB_CONTAINER = os.getenv(
#     "BLOB_CONTAINER",
#     "sensor-data"
# )

# IOTHUB_CONNECTION = os.getenv(
#     "IOTHUB_CONNECTION"
# )