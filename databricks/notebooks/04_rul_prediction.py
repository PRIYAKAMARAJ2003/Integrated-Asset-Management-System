# Databricks notebook source

# ============================================================
# 04 - RUL PREDICTION
# Integrated Asset Management System
# ============================================================

from pyspark.sql import functions as F

from pyspark.ml.feature import VectorAssembler
from pyspark.ml.regression import GBTRegressor
from pyspark.ml.evaluation import RegressionEvaluator


# ============================================================
# 1. CONFIGURATION
# ============================================================

INPUT_PATH = "/Volumes/main/default/analytics/asset_health/"

OUTPUT_PATH = "/Volumes/main/default/analytics/rul/"


# ============================================================
# 2. READ HEALTH DATA
# ============================================================

df = (
    spark.read
    .format("delta")
    .load(INPUT_PATH)
)


# ============================================================
# 3. PREPARE DATA
# ============================================================

training_df = (

    df

    .select(
        "AssetID",
        "EventTimestamp",
        "Temperature",
        "Vibration",
        "Power",
        "Fuel",
        "HealthScore"
    )

    .fillna({
        "Temperature": 0.0,
        "Vibration": 0.0,
        "Power": 0.0,
        "Fuel": 0.0,
        "HealthScore": 50.0
    })
)


# ============================================================
# 4. CREATE DERIVED RUL TARGET
# ============================================================

# This is a prototype target because the current telemetry
# data does not yet contain actual failure dates.
#
# Health >= 80 -> longer expected life
# Health 60-79 -> moderate life
# Health 40-59 -> reduced life
# Health < 40  -> short life

training_df = training_df.withColumn(

    "RUL_Target",

    F.when(
        F.col("HealthScore") >= 80,
        24.0
    )

    .when(
        F.col("HealthScore") >= 60,
        16.0
    )

    .when(
        F.col("HealthScore") >= 40,
        8.0
    )

    .otherwise(
        3.0
    )
)


# ============================================================
# 5. FEATURES
# ============================================================

feature_columns = [

    "Temperature",
    "Vibration",
    "Power",
    "Fuel",
    "HealthScore"

]


assembler = VectorAssembler(

    inputCols=feature_columns,

    outputCol="features"

)


prepared_df = assembler.transform(
    training_df
)


# ============================================================
# 6. TRAIN / TEST SPLIT
# ============================================================

train_df, test_df = prepared_df.randomSplit(
    [0.8, 0.2],
    seed=42
)


print(
    f"Training records: {train_df.count()}"
)

print(
    f"Testing records: {test_df.count()}"
)


# ============================================================
# 7. GRADIENT BOOSTED TREE MODEL
# ============================================================

gbt = GBTRegressor(

    featuresCol="features",

    labelCol="RUL_Target",

    predictionCol="PredictedRUL",

    maxIter=50,

    maxDepth=5,

    seed=42

)


model = gbt.fit(
    train_df
)


# ============================================================
# 8. PREDICTIONS
# ============================================================

predictions = model.transform(
    test_df
)


# ============================================================
# 9. EVALUATE MODEL
# ============================================================

evaluator = RegressionEvaluator(

    labelCol="RUL_Target",

    predictionCol="PredictedRUL",

    metricName="rmse"

)


rmse = evaluator.evaluate(
    predictions
)


print(
    f"RUL Model RMSE: {rmse}"
)


# ============================================================
# 10. LIMIT RUL TO POSITIVE VALUES
# ============================================================

predictions = predictions.withColumn(

    "PredictedRUL",

    F.when(
        F.col("PredictedRUL") < 0,
        0
    )

    .otherwise(
        F.round(
            F.col("PredictedRUL"),
            2
        )
    )
)


# ============================================================
# 11. RUL CATEGORY
# ============================================================

predictions = predictions.withColumn(

    "RULStatus",

    F.when(
        F.col("PredictedRUL") <= 4,
        "Urgent"
    )

    .when(
        F.col("PredictedRUL") <= 8,
        "High Priority"
    )

    .when(
        F.col("PredictedRUL") <= 16,
        "Monitor"
    )

    .otherwise(
        "Normal"
    )
)


# ============================================================
# 12. FINAL OUTPUT
# ============================================================

rul_df = predictions.select(

    "AssetID",

    "EventTimestamp",

    "Temperature",

    "Vibration",

    "Power",

    "Fuel",

    "HealthScore",

    "RUL_Target",

    "PredictedRUL",

    "RULStatus"

)


display(rul_df)


# ============================================================
# 13. SAVE OUTPUT
# ============================================================

(
    rul_df
    .write
    .mode("overwrite")
    .format("delta")
    .save(OUTPUT_PATH)
)


print(
    "RUL prediction pipeline completed."
)