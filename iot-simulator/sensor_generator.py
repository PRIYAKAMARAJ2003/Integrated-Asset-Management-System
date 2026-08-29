import random
import uuid
from datetime import datetime

from state_manager import get_state, update_state
from fault_simulator import apply_faults
from health_monitor import calculate_status


# -------------------------------------------------------
# Helper Function
# -------------------------------------------------------

def clamp(value, minimum, maximum):
    return max(minimum, min(value, maximum))


# -------------------------------------------------------
# Generate Sensor Data
# -------------------------------------------------------

def generate_sensor_data(asset):

    asset_id = asset["AssetID"]
    category = asset["Category"]

    previous_state = get_state(asset_id)

    # First reading for this asset
    if previous_state is None:

        previous_state = {

            "Temperature": None,
            "Vibration": None,
            "Power": None,
            "Fuel": None

        }

    sensor_data = {

        "SensorID": str(uuid.uuid4()),

        "AssetID": asset_id,

        "Timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),

        "Temperature": None,

        "Vibration": None,

        "Power": None,

        "Fuel": None,

        "GPSLatitude": round(random.uniform(13.000000, 13.200000), 6),

        "GPSLongitude": round(random.uniform(80.200000, 80.400000), 6),

        "Status": None,

        "Fault": None

    }

    # =====================================================
    # MACHINERY
    # =====================================================

    if category == "Machinery":

        # Temperature

        if previous_state["Temperature"] is None:
            sensor_data["Temperature"] = round(random.uniform(68, 72), 2)
        else:
            sensor_data["Temperature"] = round(
                previous_state["Temperature"] +
                random.uniform(-0.5, 0.5), 2)

        sensor_data["Temperature"] = clamp(
            sensor_data["Temperature"],
            60,
            90
        )

        # Vibration

        if previous_state["Vibration"] is None:
            sensor_data["Vibration"] = round(random.uniform(2.0, 2.5), 2)
        else:
            sensor_data["Vibration"] = round(
                previous_state["Vibration"] +
                random.uniform(-0.10, 0.10), 2)

        sensor_data["Vibration"] = clamp(
            sensor_data["Vibration"],
            1.5,
            4.0
        )

        # Power

        if previous_state["Power"] is None:
            sensor_data["Power"] = round(random.uniform(600, 650), 2)
        else:
            sensor_data["Power"] = round(
                previous_state["Power"] +
                random.uniform(-15, 15), 2)

        sensor_data["Power"] = clamp(
            sensor_data["Power"],
            400,
            900
        )

    # =====================================================
    # VEHICLE
    # =====================================================

    elif category == "Vehicle":

        if previous_state["Temperature"] is None:
            sensor_data["Temperature"] = round(random.uniform(40, 45), 2)
        else:
            sensor_data["Temperature"] = round(
                previous_state["Temperature"] +
                random.uniform(-0.4, 0.4), 2)

        sensor_data["Temperature"] = clamp(
            sensor_data["Temperature"],
            30,
            60
        )

        if previous_state["Vibration"] is None:
            sensor_data["Vibration"] = round(random.uniform(0.6, 1.0), 2)
        else:
            sensor_data["Vibration"] = round(
                previous_state["Vibration"] +
                random.uniform(-0.05, 0.05), 2)

        sensor_data["Vibration"] = clamp(
            sensor_data["Vibration"],
            0.3,
            1.5
        )

        if previous_state["Fuel"] is None:
            sensor_data["Fuel"] = round(random.uniform(80, 100), 2)
        else:
            sensor_data["Fuel"] = round(
                previous_state["Fuel"] -
                random.uniform(0.10, 0.50), 2)

        sensor_data["Fuel"] = clamp(
            sensor_data["Fuel"],
            0,
            100
        )

    # =====================================================
    # IT EQUIPMENT
    # =====================================================

    elif category == "IT Equipment":

        if previous_state["Temperature"] is None:
            sensor_data["Temperature"] = round(random.uniform(30, 35), 2)
        else:
            sensor_data["Temperature"] = round(
                previous_state["Temperature"] +
                random.uniform(-0.3, 0.3), 2)

        sensor_data["Temperature"] = clamp(
            sensor_data["Temperature"],
            25,
            50
        )

        if previous_state["Power"] is None:
            sensor_data["Power"] = round(random.uniform(180, 220), 2)
        else:
            sensor_data["Power"] = round(
                previous_state["Power"] +
                random.uniform(-8, 8), 2)

        sensor_data["Power"] = clamp(
            sensor_data["Power"],
            100,
            300
        )

    # =====================================================
    # FACILITY
    # =====================================================

    elif category == "Facility":

        if previous_state["Temperature"] is None:
            sensor_data["Temperature"] = round(random.uniform(52, 58), 2)
        else:
            sensor_data["Temperature"] = round(
                previous_state["Temperature"] +
                random.uniform(-0.4, 0.4), 2)

        sensor_data["Temperature"] = clamp(
            sensor_data["Temperature"],
            40,
            70
        )

        if previous_state["Vibration"] is None:
            sensor_data["Vibration"] = round(random.uniform(1.0, 1.5), 2)
        else:
            sensor_data["Vibration"] = round(
                previous_state["Vibration"] +
                random.uniform(-0.08, 0.08), 2)

        sensor_data["Vibration"] = clamp(
            sensor_data["Vibration"],
            0.5,
            2.0
        )

        if previous_state["Power"] is None:
            sensor_data["Power"] = round(random.uniform(450, 500), 2)
        else:
            sensor_data["Power"] = round(
                previous_state["Power"] +
                random.uniform(-10, 10), 2)

        sensor_data["Power"] = clamp(
            sensor_data["Power"],
            300,
            700
        )

    # =====================================================
    # Apply Fault Simulation
    # =====================================================

    sensor_data, fault = apply_faults(sensor_data)

    # =====================================================
    # Calculate Asset Health
    # =====================================================

    sensor_data["Status"] = calculate_status(sensor_data)

    sensor_data["Fault"] = fault

    # =====================================================
    # Update State
    # =====================================================

    update_state(asset_id, sensor_data)

    return sensor_data