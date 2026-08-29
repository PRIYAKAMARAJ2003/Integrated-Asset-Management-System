import os
import logging

from dotenv import load_dotenv


# -------------------------------------------------------
# Load Environment Variables
# -------------------------------------------------------

PROJECT_ROOT = os.path.dirname(
    os.path.dirname(
        os.path.abspath(__file__)
    )
)

ENV_FILE = os.path.join(
    PROJECT_ROOT,
    ".env"
)

load_dotenv(ENV_FILE)


# -------------------------------------------------------
# IoT Configuration
# -------------------------------------------------------

IOTHUB_DEVICE_CONNECTION_STRING = os.getenv(
    "IOTHUB_DEVICE_CONNECTION_STRING"
)


# -------------------------------------------------------
# Database Configuration
# -------------------------------------------------------

DATABASE_PATH = os.path.join(
    PROJECT_ROOT,
    "database",
    "asset_management.db"
)


# -------------------------------------------------------
# Simulator Configuration
# -------------------------------------------------------

READING_INTERVAL = 5


# -------------------------------------------------------
# Logging Configuration
# -------------------------------------------------------

LOG_FOLDER = os.path.join(
    PROJECT_ROOT,
    "iot-simulator",
    "logs"
)

os.makedirs(
    LOG_FOLDER,
    exist_ok=True
)

LOG_FILE = os.path.join(
    LOG_FOLDER,
    "simulator.log"
)


logging.basicConfig(

    filename=LOG_FILE,

    level=logging.INFO,

    format="%(asctime)s | %(levelname)s | %(message)s"

)


# import os
# import logging


# # Base Project Directory
# PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# # Database Path
# DATABASE_PATH = os.path.join(
#     PROJECT_ROOT,
#     "database",
#     "asset_management.db"
# )

# # Sensor Reading Interval (seconds)
# READING_INTERVAL = 5

# LOG_FOLDER = os.path.join(PROJECT_ROOT, "iot-simulator", "logs")

# os.makedirs(LOG_FOLDER, exist_ok=True)

# LOG_FILE = os.path.join(LOG_FOLDER, "simulator.log")

# logging.basicConfig(

#     filename=LOG_FILE,

#     level=logging.INFO,

#     format="%(asctime)s | %(levelname)s | %(message)s"

# )

