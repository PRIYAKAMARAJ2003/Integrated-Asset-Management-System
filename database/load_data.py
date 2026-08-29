import sqlite3
import pandas as pd
import os

# -------------------------------------------------------
# File Paths
# -------------------------------------------------------

current_folder = os.path.dirname(__file__)
project_folder = os.path.dirname(current_folder)

database_path = os.path.join(current_folder, "asset_management.db")

assets_file = os.path.join(project_folder, "datasets", "assets.xlsx")
maintenance_file = os.path.join(project_folder, "datasets", "maintenance.xlsx")
telemetry_file = os.path.join(project_folder, "datasets", "telemetry.xlsx")

# -------------------------------------------------------
# Connect to Database
# -------------------------------------------------------

conn = sqlite3.connect(database_path)
cursor = conn.cursor()

print("Connected to SQLite Database\n")

# -------------------------------------------------------
# Read Excel Files
# -------------------------------------------------------

assets_df = pd.read_excel(assets_file)
maintenance_df = pd.read_excel(maintenance_file)
telemetry_df = pd.read_excel(telemetry_file)

print("Excel files loaded successfully.\n")

# -------------------------------------------------------
# Display Sample Data
# -------------------------------------------------------

print("========== ASSETS ==========")
print(assets_df.head())

print("\n========== MAINTENANCE ==========")
print(maintenance_df.head())

print("\n========== TELEMETRY ==========")
print(telemetry_df.head())

# -------------------------------------------------------
# Clear Existing Data
# -------------------------------------------------------

cursor.execute("DELETE FROM Prediction")
cursor.execute("DELETE FROM SensorData")
cursor.execute("DELETE FROM Maintenance")
cursor.execute("DELETE FROM Asset")

conn.commit()

print("\nExisting records deleted.\n")

# -------------------------------------------------------
# Insert Asset Data
# -------------------------------------------------------

assets_df.to_sql(
    "Asset",
    conn,
    if_exists="append",
    index=False
)

print(f"{len(assets_df)} Asset records inserted.")

# -------------------------------------------------------
# Insert Maintenance Data
# -------------------------------------------------------

maintenance_df.to_sql(
    "Maintenance",
    conn,
    if_exists="append",
    index=False
)

print(f"{len(maintenance_df)} Maintenance records inserted.")

# -------------------------------------------------------
# Insert Sensor Data
# -------------------------------------------------------

telemetry_df.to_sql(
    "SensorData",
    conn,
    if_exists="append",
    index=False
)

print(f"{len(telemetry_df)} Sensor records inserted.")

conn.commit()

# -------------------------------------------------------
# Verify Data
# -------------------------------------------------------

print("\n========== DATABASE COUNTS ==========")

tables = [
    "Asset",
    "Maintenance",
    "SensorData",
    "Prediction"
]

for table in tables:
    cursor.execute(f"SELECT COUNT(*) FROM {table}")
    count = cursor.fetchone()[0]
    print(f"{table}: {count}")

print("\n========== SAMPLE QUERY ==========")

query = """
SELECT
    A.AssetName,
    S.Temperature,
    S.Vibration
FROM Asset A
JOIN SensorData S
ON A.AssetID = S.AssetID;
"""

result = pd.read_sql_query(query, conn)

print(result)

conn.close()

print("\nDatabase loading completed successfully.")