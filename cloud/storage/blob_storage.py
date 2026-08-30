import json
from datetime import datetime

from azure.storage.blob import BlobServiceClient

from config.settings import (
    STORAGE_CONNECTION_STRING,
    BLOB_CONTAINER
)


class BlobStorage:

    def __init__(self):

        self.service = BlobServiceClient.from_connection_string(
            STORAGE_CONNECTION_STRING
        )

        self.container = self.service.get_container_client(
            BLOB_CONTAINER
        )

    def upload_sensor_data(self, sensor_data):

        filename = (
            f"{sensor_data['AssetID']}_"
            f"{datetime.now().strftime('%Y%m%d_%H%M%S_%f')}.json"
        )

        blob_client = self.container.get_blob_client(
            filename
        )

        blob_client.upload_blob(
            json.dumps(
                sensor_data,
                indent=4
            ),
            overwrite=True
        )

        print(
            f"Uploaded {filename} to Blob Storage."
        )

# import json
# from datetime import datetime

# from azure.storage.blob import BlobServiceClient

# from config.settings import (
#     STORAGE_CONNECTION_STRING,
#     BLOB_CONTAINER
# )


# class BlobStorage:

#     def __init__(self):

#         self.service = BlobServiceClient.from_connection_string(
#             STORAGE_CONNECTION_STRING
#         )

#         self.container = self.service.get_container_client(
#             BLOB_CONTAINER
#         )

#     def upload_sensor_data(self, sensor_data):

#         filename = (
#             f"{sensor_data['AssetID']}_"
#             f"{datetime.now().strftime('%Y%m%d_%H%M%S_%f')}.json"
#         )

#         blob_client = self.container.get_blob_client(filename)

#         blob_client.upload_blob(
#             json.dumps(sensor_data, indent=4),
#             overwrite=True
#         )

#         print(
#             f"Uploaded {filename} to Blob Storage."
#         )