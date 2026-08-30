# Databricks notebook source

# ============================================================
# 01 - TELEMETRY INGESTION
# Integrated Asset Management System
# ============================================================

from pyspark.sql import functions as F
from pyspark.sql.types import (
    StructType,
    StructField,
    StringType,
    DoubleType
)

# ============================================================
# 1. CONFIGURATION
# ============================================================

# ------------------------------------------------------------
# IMPORTANT:
# Replace this with the location where your telemetry JSON
# files are available inside Databricks.
#
# Example:
# /Volumes/main/default/iot_telemetry/
#
# Do NOT put an Azure storage key or connection string here.
# ------------------------------------------------------------

INPUT_PATH = "/Volumes/main/default/iot_telemetry/"

OUTPUT_PATH = "/Volumes/main/default/analytics/clean_telemetry/"


# ============================================================
# 2. TELEMETRY SCHEMA
# ============================================================

telemetry_schema = StructType([

    StructField("SensorID", StringType(), True),

    StructField("AssetID", StringType(), True),

    StructField("Timestamp", StringType(), True),

    StructField("Temperature", DoubleType(), True),

    StructField("Vibration", DoubleType(), True),

    StructField("Power", DoubleType(), True),

    StructField("Fuel", DoubleType(), True),

    StructField("GPSLatitude", DoubleType(), True),

    StructField("GPSLongitude", DoubleType(), True),

    StructField("Status", StringType(), True),

    StructField("Fault", StringType(), True)

])


# ============================================================
# 3. READ TELEMETRY
# ============================================================

raw_df = (
    spark.read
    .schema(telemetry_schema)
    .json(INPUT_PATH)
)


# ============================================================
# 4. DISPLAY RAW DATA
# ============================================================

print("Raw telemetry record count:")
print(raw_df.count())

display(raw_df)


# ============================================================
# 5. CLEAN DATA
# ============================================================

clean_df = (

    raw_df

    # Convert timestamp
    .withColumn(
        "EventTimestamp",
        F.to_timestamp(
            F.col("Timestamp"),
            "yyyy-MM-dd HH:mm:ss"
        )
    )

    # Trim AssetID
    .withColumn(
        "AssetID",
        F.trim(F.col("AssetID"))
    )

    # Convert Status to uppercase
    .withColumn(
        "Status",
        F.upper(
            F.trim(
                F.coalesce(
                    F.col("Status"),
                    F.lit("N")
                )
            )
        )
    )

    # Replace missing fault with NONE
    .withColumn(
        "Fault",
        F.when(
            F.col("Fault").isNull(),
            F.lit("NONE")
        )
        .otherwise(F.col("Fault"))
    )

    # Ensure sensor values are numeric
    .withColumn(
        "Temperature",
        F.col("Temperature").cast("double")
    )

    .withColumn(
        "Vibration",
        F.col("Vibration").cast("double")
    )

    .withColumn(
        "Power",
        F.col("Power").cast("double")
    )

    .withColumn(
        "Fuel",
        F.col("Fuel").cast("double")
    )
)


# ============================================================
# 6. REMOVE INVALID RECORDS
# ============================================================

clean_df = clean_df.filter(
    F.col("AssetID").isNotNull()
)


# ============================================================
# 7. SELECT FINAL COLUMNS
# ============================================================

clean_df = clean_df.select(

    "SensorID",
    "AssetID",
    "EventTimestamp",

    "Temperature",
    "Vibration",
    "Power",
    "Fuel",

    "GPSLatitude",
    "GPSLongitude",

    "Status",
    "Fault"

)


# ============================================================
# 8. REMOVE DUPLICATES
# ============================================================

clean_df = clean_df.dropDuplicates(
    ["SensorID"]
)


# ============================================================
# 9. DATA QUALITY SUMMARY
# ============================================================

print("Clean telemetry record count:")
print(clean_df.count())

print("Distinct assets:")
print(
    clean_df
    .select("AssetID")
    .distinct()
    .count()
)

display(clean_df)


# ============================================================
# 10. WRITE CLEAN DATA
# ============================================================

(
    clean_df
    .write
    .mode("overwrite")
    .format("delta")
    .save(OUTPUT_PATH)
)


print("Clean telemetry dataset successfully created.")


# ============================================================
# 11. VALIDATION
# ============================================================

validation_df = spark.read.format("delta").load(
    OUTPUT_PATH
)

print("Stored clean telemetry records:")
print(validation_df.count())

display(validation_df)