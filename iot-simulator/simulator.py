import os
import sys
import random
import time
import logging

PROJECT_ROOT = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..")
)

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from database import get_assets
from database import insert_sensor_data
from sensor_generator import generate_sensor_data
from config import READING_INTERVAL
from cloud.device.iot_client import IoTClient


def run_simulator():

    assets = get_assets()

    print(f"{len(assets)} assets loaded.\n")

    # ------------------------------------------
    # Connect to Azure IoT Hub
    # ------------------------------------------

    iot_client = IoTClient()

    while True:

        asset = random.choice(assets)

        sensor_data = generate_sensor_data(asset)

        print("===================================================")
        print("Generated Sensor Reading")
        print("===================================================")

        for key, value in sensor_data.items():

            print(f"{key:15}: {value}")

        # ------------------------------------------
        # Save to SQLite
        # ------------------------------------------

        insert_sensor_data(sensor_data)

        print("\nSaved to SQLite Database.")

        # ------------------------------------------
        # Send to Azure IoT Hub
        # ------------------------------------------

        try:

            iot_client.send_sensor_data(sensor_data)

        except Exception as ex:

            print("\nAzure Error")

            print(ex)

        # ------------------------------------------
        # Log
        # ------------------------------------------

        logging.info(

            f"{sensor_data['AssetID']} | "

            f"Temp={sensor_data['Temperature']} | "

            f"Vibration={sensor_data['Vibration']} | "

            f"Power={sensor_data['Power']} | "

            f"Fuel={sensor_data['Fuel']} | "

            f"Status={sensor_data['Status']} | "

            f"Fault={sensor_data['Fault']}"

        )

        print()

        print("---------------------------------------")

        print(f"Status : {sensor_data['Status']}")

        print(f"Fault  : {sensor_data['Fault']}")

        print("---------------------------------------")

        print(f"\nWaiting {READING_INTERVAL} seconds...\n")

        time.sleep(READING_INTERVAL)


if __name__ == "__main__":

    print("==============================================")

    print("Integrated Asset Management Simulator")

    print("==============================================\n")

    run_simulator()



# import random
# import time
# import logging

# from database import get_assets
# from database import insert_sensor_data

# from sensor_generator import generate_sensor_data

# from config import READING_INTERVAL


# def run_simulator():

#     assets = get_assets()

#     print(f"{len(assets)} assets loaded.\n")

#     while True:

#         asset = random.choice(assets)

#         sensor_data = generate_sensor_data(asset)

#         print("==========================================================")
#         print("               GENERATED SENSOR READING")
#         print("==========================================================")

#         for key, value in sensor_data.items():
#             print(f"{key:15}: {value}")

#         insert_sensor_data(sensor_data)

#         # --------------------------------------------------
#         # Logging
#         # --------------------------------------------------

#         logging.info(

#             f"{sensor_data['AssetID']} | "
#             f"Temp={sensor_data['Temperature']} | "
#             f"Vibration={sensor_data['Vibration']} | "
#             f"Power={sensor_data['Power']} | "
#             f"Fuel={sensor_data['Fuel']} | "
#             f"Status={sensor_data['Status']} | "
#             f"Fault={sensor_data['Fault']}"

#         )

#         print("\n--------------------------------------------------")
#         print(f"Status : {sensor_data['Status']}")

#         if sensor_data["Fault"] is not None:
#             print(f"Fault  : {sensor_data['Fault']}")
#         else:
#             print("Fault  : None")

#         print("--------------------------------------------------")

#         print("\nSensor reading saved successfully to SQLite Database.")

#         print(f"\nWaiting {READING_INTERVAL} seconds...\n")

#         time.sleep(READING_INTERVAL)


# if __name__ == "__main__":

#     print("======================================================")
#     print(" Integrated Asset Management IoT Simulator")
#     print("======================================================\n")

#     run_simulator()