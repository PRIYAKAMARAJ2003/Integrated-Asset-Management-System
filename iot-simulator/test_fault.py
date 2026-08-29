from sensor_generator import generate_sensor_data
from fault_simulator import apply_faults
from health_monitor import calculate_status


asset = {

    "AssetID":"A001",
    "Category":"Machinery"

}

for i in range(20):

    sensor = generate_sensor_data(asset)

    sensor, fault = apply_faults(sensor)

    status = calculate_status(sensor)

    print("--------------------------------")

    print(sensor)

    print("Fault :", fault)

    print("Status:", status)