import sqlite3
import os

# -------------------------------------------------------
# Database Path
# -------------------------------------------------------

database_name = "asset_management.db"

database_path = os.path.join(os.path.dirname(__file__), database_name)

# -------------------------------------------------------
# Create Database Connection
# -------------------------------------------------------

conn = sqlite3.connect(database_path)

cursor = conn.cursor()

# Enable Foreign Keys
cursor.execute("PRAGMA foreign_keys = ON;")

print("Connected to SQLite Database")

# -------------------------------------------------------
# Create Asset Table
# -------------------------------------------------------

cursor.execute("""
CREATE TABLE IF NOT EXISTS Asset
(
    AssetID TEXT PRIMARY KEY,
    AssetName TEXT NOT NULL,
    Category TEXT NOT NULL,
    Location TEXT,
    PurchaseDate TEXT,
    PurchaseCost REAL,
    WarrantyExpiry TEXT,
    Status TEXT
);
""")

print("Asset table created.")

# -------------------------------------------------------
# Create SensorData Table
# -------------------------------------------------------

cursor.execute("""
CREATE TABLE IF NOT EXISTS SensorData
(
    SensorID TEXT PRIMARY KEY,
    AssetID TEXT NOT NULL,
    Timestamp TEXT,
    Temperature REAL,
    Vibration REAL,
    Power REAL,
    Fuel REAL,
    GPSLatitude REAL,
    GPSLongitude REAL,

    FOREIGN KEY (AssetID)
        REFERENCES Asset(AssetID)
);
""")

print("SensorData table created.")

# -------------------------------------------------------
# Create Maintenance Table
# -------------------------------------------------------

cursor.execute("""
CREATE TABLE IF NOT EXISTS Maintenance
(
    MaintenanceID TEXT PRIMARY KEY,
    AssetID TEXT NOT NULL,
    MaintenanceDate TEXT,
    Engineer TEXT,
    Description TEXT,
    Cost REAL,
    NextMaintenanceDate TEXT,

    FOREIGN KEY (AssetID)
        REFERENCES Asset(AssetID)
);
""")

print("Maintenance table created.")

# -------------------------------------------------------
# Create Prediction Table
# -------------------------------------------------------

cursor.execute("""
CREATE TABLE IF NOT EXISTS Prediction
(
    PredictionID TEXT PRIMARY KEY,
    AssetID TEXT NOT NULL,
    HealthScore REAL,
    RemainingUsefulLife INTEGER,
    RiskLevel TEXT,
    Recommendation TEXT,
    GeneratedTime TEXT,

    FOREIGN KEY (AssetID)
        REFERENCES Asset(AssetID)
);
""")

print("Prediction table created.")

# -------------------------------------------------------
# Commit Changes
# -------------------------------------------------------

conn.commit()

print("Database successfully created.")

# -------------------------------------------------------
# Close Connection
# -------------------------------------------------------

conn.close()

print("Connection closed.")