import sqlite3
from config import DATABASE_PATH


def get_connection():
    """
    Returns a connection to the SQLite database.
    """
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def get_assets():
    """
    Retrieves all assets from the Asset table.
    """

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            AssetID,
            AssetName,
            Category
        FROM Asset
    """)

    assets = cursor.fetchall()

    conn.close()

    return assets


def insert_sensor_data(sensor_data):
    """
    Inserts one sensor reading into the SensorData table.
    """

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO SensorData
        (
            SensorID,
            AssetID,
            Timestamp,
            Temperature,
            Vibration,
            Power,
            Fuel,
            GPSLatitude,
            GPSLongitude,
            Status
        )
        VALUES
        (
            ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
        )
    """,
    (
        sensor_data["SensorID"],
        sensor_data["AssetID"],
        sensor_data["Timestamp"],
        sensor_data["Temperature"],
        sensor_data["Vibration"],
        sensor_data["Power"],
        sensor_data["Fuel"],
        sensor_data["GPSLatitude"],
        sensor_data["GPSLongitude"],
        sensor_data["Status"]
    ))

    conn.commit()
    conn.close()