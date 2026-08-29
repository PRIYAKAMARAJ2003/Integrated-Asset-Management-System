"""
fault_simulator.py

Randomly injects faults into sensor readings.
"""

import random


OVERHEATING_PROBABILITY = 0.03
HIGH_VIBRATION_PROBABILITY = 0.02
POWER_SPIKE_PROBABILITY = 0.02
LOW_FUEL_PROBABILITY = 0.04


def apply_faults(sensor_data):

    fault = None

    # -----------------------------------
    # Temperature
    # -----------------------------------

    if sensor_data["Temperature"] is not None:

        if random.random() < OVERHEATING_PROBABILITY:

            sensor_data["Temperature"] += random.uniform(15,25)

            fault = "OVERHEATING"

    # -----------------------------------
    # Vibration
    # -----------------------------------

    if sensor_data["Vibration"] is not None:

        if random.random() < HIGH_VIBRATION_PROBABILITY:

            sensor_data["Vibration"] += random.uniform(1.5,2.5)

            fault = "HIGH_VIBRATION"

    # -----------------------------------
    # Power
    # -----------------------------------

    if sensor_data["Power"] is not None:

        if random.random() < POWER_SPIKE_PROBABILITY:

            sensor_data["Power"] += random.uniform(150,250)

            fault = "POWER_SPIKE"

    # -----------------------------------
    # Fuel
    # -----------------------------------

    if sensor_data["Fuel"] is not None:

        if random.random() < LOW_FUEL_PROBABILITY:

            sensor_data["Fuel"] -= random.uniform(30,50)

            sensor_data["Fuel"] = max(0, sensor_data["Fuel"])

            fault = "LOW_FUEL"

    return sensor_data, fault