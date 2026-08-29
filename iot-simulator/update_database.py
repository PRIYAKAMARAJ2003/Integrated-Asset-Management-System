import sqlite3
from config import DATABASE_PATH

conn = sqlite3.connect(DATABASE_PATH)

cursor = conn.cursor()

try:
    cursor.execute("""
        ALTER TABLE SensorData
        ADD COLUMN Status TEXT;
    """)

    conn.commit()

    print("✅ Status column added successfully.")

except sqlite3.OperationalError as e:
    print(e)

finally:
    conn.close()