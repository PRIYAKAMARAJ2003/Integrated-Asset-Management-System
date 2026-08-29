import os
import sys

PROJECT_ROOT = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "../..")
)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from cloud.device.iot_client import IoTClient

client = IoTClient()

sample = {

    "AssetID": "A001",

    "Temperature": 72,

    "Vibration": 2.1,

    "Power": 620,

    "Fuel": None,

    "Status": "NORMAL",

    "Fault": None

}

client.send_sensor_data(sample)

client.disconnect()