from cloud.storage.blob_storage import BlobStorage

blob = BlobStorage()

sample = {

    "AssetID":"A001",

    "Temperature":71.8,

    "Vibration":2.2,

    "Power":618,

    "Fuel":None,

    "Status":"NORMAL",

    "Fault":None

}

blob.upload_sensor_data(sample)