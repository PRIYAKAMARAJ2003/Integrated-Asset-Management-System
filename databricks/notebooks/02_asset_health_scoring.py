# Databricks notebook source

# ============================================================
# 02 - ASSET HEALTH SCORING
# Integrated Asset Management System
# ============================================================

from pyspark.sql import functions as F


# ============================================================
# 1. CONFIGURATION
# ============================================================

INPUT_PATH = "/Volumes/main/default/analytics/clean_telemetry/"

OUTPUT_PATH = "/Volumes/main/default/analytics/asset_health/"


# ============================================================
# 2. READ CLEAN TELEMETRY
# ============================================================

df = (
    spark.read
    .format("delta")
    .load(INPUT_PATH)
)

print("Telemetry records:")
print(df.count())


# ============================================================
# 3. TEMPERATURE SCORE
# ============================================================

# Healthy temperature is considered approximately
# 60-75 for machinery.
#
# The scoring function gradually reduces the score
# when temperature moves away from the healthy range.

df = df.withColumn(
    "TemperatureScore",

    F.when(
        F.col("Temperature").isNull(),
        F.lit(100.0)
    )

    .when(
        (F.col("Temperature") >= 60) &
        (F.col("Temperature") <= 75),
        F.lit(100.0)
    )

    .when(
        (F.col("Temperature") > 75) &
        (F.col("Temperature") <= 85),
        100 -
        ((F.col("Temperature") - 75) * 5)
    )

    .when(
        F.col("Temperature") > 85,
        F.lit(40.0)
    )

    .otherwise(
        F.lit(80.0)
    )
)


# ============================================================
# 4. VIBRATION SCORE
# ============================================================

df = df.withColumn(
    "VibrationScore",

    F.when(
        F.col("Vibration").isNull(),
        F.lit(100.0)
    )

    .when(
        F.col("Vibration") <= 2.5,
        F.lit(100.0)
    )

    .when(
        F.col("Vibration") <= 3.0,
        100 -
        ((F.col("Vibration") - 2.5) * 80)
    )

    .when(
        F.col("Vibration") <= 4.0,
        60 -
        ((F.col("Vibration") - 3.0) * 40)
    )

    .otherwise(
        F.lit(20.0)
    )
)


# ============================================================
# 5. POWER SCORE
# ============================================================

df = df.withColumn(
    "PowerScore",

    F.when(
        F.col("Power").isNull(),
        F.lit(100.0)
    )

    .when(
        F.col("Power") <= 650,
        F.lit(100.0)
    )

    .when(
        F.col("Power") <= 750,
        100 -
        ((F.col("Power") - 650) * 0.4)
    )

    .when(
        F.col("Power") <= 900,
        60 -
        ((F.col("Power") - 750) * 0.2)
    )

    .otherwise(
        F.lit(20.0)
    )
)


# ============================================================
# 6. FUEL SCORE
# ============================================================

df = df.withColumn(
    "FuelScore",

    F.when(
        F.col("Fuel").isNull(),
        F.lit(100.0)
    )

    .when(
        F.col("Fuel") >= 50,
        F.lit(100.0)
    )

    .when(
        F.col("Fuel") >= 25,
        F.lit(70.0)
    )

    .when(
        F.col("Fuel") >= 10,
        F.lit(40.0)
    )

    .otherwise(
        F.lit(20.0)
    )
)


# ============================================================
# 7. COMPONENT WEIGHTS
# ============================================================

# Temperature : 30%
# Vibration   : 30%
# Power       : 25%
# Fuel        : 15%

df = df.withColumn(
    "HealthScore",

    (
        F.col("TemperatureScore") * 0.30
        +
        F.col("VibrationScore") * 0.30
        +
        F.col("PowerScore") * 0.25
        +
        F.col("FuelScore") * 0.15
    )
)


# ============================================================
# 8. LIMIT HEALTH SCORE TO 0-100
# ============================================================

df = df.withColumn(
    "HealthScore",

    F.when(
        F.col("HealthScore") < 0,
        0
    )

    .when(
        F.col("HealthScore") > 100,
        100
    )

    .otherwise(
        F.round(
            F.col("HealthScore"),
            2
        )
    )
)


# ============================================================
# 9. HEALTH CATEGORY
# ============================================================

df = df.withColumn(

    "HealthCategory",

    F.when(
        F.col("HealthScore") >= 80,
        "Healthy"
    )

    .when(
        F.col("HealthScore") >= 60,
        "Warning"
    )

    .when(
        F.col("HealthScore") >= 40,
        "At Risk"
    )

    .otherwise(
        "Critical"
    )
)


# ============================================================
# 10. SELECT OUTPUT
# ============================================================

health_df = df.select(

    "SensorID",
    "AssetID",
    "EventTimestamp",

    "Temperature",
    "Vibration",
    "Power",
    "Fuel",

    "TemperatureScore",
    "VibrationScore",
    "PowerScore",
    "FuelScore",

    "HealthScore",
    "HealthCategory",

    "Status",
    "Fault"
)


# ============================================================
# 11. DISPLAY
# ============================================================

display(health_df)


# ============================================================
# 12. WRITE OUTPUT
# ============================================================

(
    health_df
    .write
    .mode("overwrite")
    .format("delta")
    .save(OUTPUT_PATH)
)


print("Asset health scores successfully generated.")


# ============================================================
# 13. ASSET SUMMARY
# ============================================================

asset_summary = (

    health_df

    .groupBy("AssetID")

    .agg(

        F.round(
            F.avg("HealthScore"),
            2
        ).alias("AverageHealthScore"),

        F.min("HealthScore")
        .alias("MinimumHealthScore"),

        F.max("HealthScore")
        .alias("MaximumHealthScore"),

        F.count("*")
        .alias("TelemetryCount")

    )

    .withColumn(

        "HealthCategory",

        F.when(
            F.col("AverageHealthScore") >= 80,
            "Healthy"
        )

        .when(
            F.col("AverageHealthScore") >= 60,
            "Warning"
        )

        .when(
            F.col("AverageHealthScore") >= 40,
            "At Risk"
        )

        .otherwise(
            "Critical"
        )
    )
)

display(asset_summary)