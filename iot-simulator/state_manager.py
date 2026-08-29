"""
state_manager.py

Maintains the latest sensor values for each asset.
"""

asset_states = {}

def get_state(asset_id):

    return asset_states.get(asset_id)

def update_state(asset_id, sensor_data):

    asset_states[asset_id] = {

        "Temperature":sensor_data["Temperature"],

        "Vibration":sensor_data["Vibration"],

        "Power":sensor_data["Power"],

        "Fuel":sensor_data["Fuel"]

    }
