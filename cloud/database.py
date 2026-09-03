import sqlite3
from pathlib import Path


# ============================================================
# DATABASE LOCATION
# ============================================================

# function_app.py is located inside:
#
# Integrated-Asset-Management-System/
# └── cloud/
#     └── function_app.py
#
# The SQLite database is located inside:
#
# Integrated-Asset-Management-System/
# └── database/
#     └── asset_management.db
#
# Therefore:
# cloud folder -> parent folder -> project root
# project root -> database -> asset_management.db

PROJECT_ROOT = Path(__file__).resolve().parent.parent

DATABASE_PATH = PROJECT_ROOT / "database" / "asset_management.db"


# ============================================================
# DATABASE CONNECTION
# ============================================================

def get_connection():
    """
    Creates and returns a connection to the SQLite database.
    """

    connection = sqlite3.connect(str(DATABASE_PATH))

    connection.row_factory = sqlite3.Row

    return connection


# ============================================================
# GET ASSETS
# ============================================================

def get_assets():
    """
    Retrieves all assets from the Asset table.
    """

    connection = get_connection()

    try:

        cursor = connection.cursor()

        cursor.execute("""
            SELECT
                AssetID,
                AssetName,
                Category
            FROM Asset
            ORDER BY AssetID
        """)

        rows = cursor.fetchall()

        assets = []

        for row in rows:

            assets.append({
                "AssetID": row["AssetID"],
                "AssetName": row["AssetName"],
                "Category": row["Category"]
            })

        return assets

    finally:

        connection.close()