# Databricks notebook source

# ============================================================
# 03 - ANOMALY DETECTION
# Integrated Asset Management System
# ============================================================

from pyspark.sql import functions as F

from pyspark.ml.feature import VectorAssembler
from pyspark.ml.clustering import KMeans


# ============================================================
# 1. CONFIGURATION
# ============================================================

INPUT_PATH = "/Volumes/main/default/analytics/clean_telemetry/"

OUTPUT_PATH = "/Volumes/main/default/analytics/anomalies/"


# ============================================================
# 2. READ DATA
# ============================================================

df = (
    spark.read
    .format("delta")
    .load(INPUT_PATH)
)


# ============================================================
# 3. CREATE ANOMALY FEATURES
# ============================================================

feature_columns = [
    "Temperature",
    "Vibration",
    "Power"
]


# Replace null values

model_df = df.fillna({
    "Temperature": 0.0,
    "Vibration": 0.0,
    "Power": 0.0
})


# ============================================================
# 4. ASSEMBLE FEATURES
# ============================================================

assembler = VectorAssembler(
    inputCols=feature_columns,
    outputCol="features"
)

feature_df = assembler.transform(model_df)


# ============================================================
# 5. CLUSTER BASELINE
# ============================================================

# KMeans is used here to establish the normal operating
# profile for the current telemetry dataset.
#
# The resulting distance is then used as an anomaly signal.
# This keeps the notebook runnable in a standard Spark
# environment.

kmeans = KMeans(
    k=2,
    seed=42,
    featuresCol="features",
    predictionCol="cluster"
)

model = kmeans.fit(feature_df)

clustered_df = model.transform(feature_df)


# ============================================================
# 6. CALCULATE DISTANCE FROM CLUSTER CENTER
# ============================================================

centers = model.clusterCenters()


def squared_distance(vector, center):

    total = 0.0

    for i in range(len(center)):

        difference = vector[i] - center[i]

        total += difference * difference

    return float(total)


from pyspark.sql.types import DoubleType
from pyspark.sql.functions import udf


broadcast_centers = spark.sparkContext.broadcast(
    centers
)


def calculate_distance(vector, cluster):

    center = broadcast_centers.value[int(cluster)]

    return squared_distance(
        vector,
        center
    )


distance_udf = udf(
    calculate_distance,
    DoubleType()
)


anomaly_df = clustered_df.withColumn(
    "AnomalyDistance",

    distance_udf(
        F.col("features"),
        F.col("cluster")
    )
)


# ============================================================
# 7. DETERMINE THRESHOLD
# ============================================================

threshold = (
    anomaly_df
    .approxQuantile(
        "AnomalyDistance",
        [0.95],
        0.01
    )[0]
)


print(
    f"Anomaly threshold: {threshold}"
)


# ============================================================
# 8. ANOMALY FLAG
# ============================================================

anomaly_df = anomaly_df.withColumn(

    "IsAnomaly",

    F.when(
        F.col("AnomalyDistance") >= threshold,
        1
    )

    .otherwise(
        0
    )
)


# ============================================================
# 9. FAILURE SCENARIO DETECTION
# ============================================================

anomaly_df = anomaly_df.withColumn(

    "FailureScenario",

    F.when(

        (F.col("IsAnomaly") == 1) &
        (F.col("Vibration") > 3.0),

        "Bearing Wear"
    )

    .when(

        (F.col("IsAnomaly") == 1) &
        (F.col("Temperature") > 80),

        "Cooling Failure"
    )

    .when(

        (F.col("IsAnomaly") == 1) &
        (F.col("Power") > 750),

        "Power Overconsumption"
    )

    .otherwise(
        "None"
    )
)


# ============================================================
# 10. ANOMALY SEVERITY
# ============================================================

anomaly_df = anomaly_df.withColumn(

    "AnomalySeverity",

    F.when(

        (F.col("IsAnomaly") == 1) &
        (
            (F.col("Vibration") > 3.5) |
            (F.col("Temperature") > 85) |
            (F.col("Power") > 850)
        ),

        "Critical"
    )

    .when(

        F.col("IsAnomaly") == 1,

        "Warning"
    )

    .otherwise(
        "Normal"
    )
)


# ============================================================
# 11. FINAL OUTPUT
# ============================================================

result_df = anomaly_df.select(

    "SensorID",
    "AssetID",
    "EventTimestamp",

    "Temperature",
    "Vibration",
    "Power",
    "Fuel",

    "AnomalyDistance",

    "IsAnomaly",

    "FailureScenario",

    "AnomalySeverity",

    "Status",
    "Fault"
)


display(result_df)


# ============================================================
# 12. SAVE RESULTS
# ============================================================

(
    result_df
    .write
    .mode("overwrite")
    .format("delta")
    .save(OUTPUT_PATH)
)


print(
    "Anomaly detection completed successfully."
)


# ============================================================
# 13. ANOMALY SUMMARY
# ============================================================

summary_df = (

    result_df

    .groupBy(
        "FailureScenario",
        "AnomalySeverity"
    )

    .agg(
        F.count("*")
        .alias("Count")
    )

    .orderBy(
        F.desc("Count")
    )
)

display(summary_df)