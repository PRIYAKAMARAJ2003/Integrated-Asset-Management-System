"""
health_monitor.py

Determines the health status of an asset
based on the generated sensor values.
"""


def calculate_status(sensor_data):

    status = "NORMAL"

    # -------------------------
    # Temperature
    # -------------------------

    temp = sensor_data.get("Temperature")

    if temp is not None:

        if temp >= 90:
            return "CRITICAL"

        elif temp >= 80:
            status = "WARNING"

    # -------------------------
    # Vibration
    # -------------------------

    vibration = sensor_data.get("Vibration")

    if vibration is not None:

        if vibration >= 3.5:
            return "CRITICAL"

        elif vibration >= 3.0:
            status = "WARNING"

    # -------------------------
    # Fuel
    # -------------------------

    fuel = sensor_data.get("Fuel")

    if fuel is not None:

        if fuel <= 15:
            return "CRITICAL"

        elif fuel <= 30:
            status = "WARNING"

    # -------------------------
    # Power
    # -------------------------

    power = sensor_data.get("Power")

    if power is not None:

        if power >= 850:
            return "CRITICAL"

        elif power >= 750:
            status = "WARNING"

    return status