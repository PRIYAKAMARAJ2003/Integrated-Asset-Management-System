import json

from azure.iot.device import IoTHubDeviceClient, Message

from cloud.config.settings import IOT_CONNECTION_STRING


class IoTClient:

    def __init__(self):

        self.client = IoTHubDeviceClient.create_from_connection_string(
            IOT_CONNECTION_STRING
        )

        self.client.connect()

        print("\nConnected to Azure IoT Hub\n")

    def send_sensor_data(self, sensor_data):

        message_json = json.dumps(sensor_data)

        message = Message(message_json)

        message.content_encoding = "utf-8"

        message.content_type = "application/json"

        self.client.send_message(message)

        print("Telemetry sent successfully.")

    def disconnect(self):

        self.client.disconnect()

        print("Disconnected from Azure IoT Hub.")