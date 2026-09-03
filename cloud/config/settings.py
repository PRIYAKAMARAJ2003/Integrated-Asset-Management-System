import os
import json
from pathlib import Path


# ============================================================
# PROJECT PATH
# ============================================================

# settings.py is located at:
#
# cloud/config/settings.py
#
# Project root is:
#
# Integrated-Asset-Management-System/
#
# Therefore:
# settings.py
#   -> config
#   -> cloud
#   -> project root

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent


# ============================================================
# LOAD LOCAL SETTINGS
# ============================================================

LOCAL_SETTINGS_PATH = PROJECT_ROOT / "cloud" / "local.settings.json"


def load_local_settings():
    """
    Loads values from Azure Functions local.settings.json
    when running the IoT simulator locally.

    Azure Functions itself normally provides these values
    through environment variables.
    """

    if not LOCAL_SETTINGS_PATH.exists():
        return {}

    try:

        with open(
            LOCAL_SETTINGS_PATH,
            "r",
            encoding="utf-8"
        ) as file:

            settings = json.load(file)

        return settings.get("Values", {})

    except Exception:
        return {}


LOCAL_SETTINGS = load_local_settings()


# ============================================================
# HELPER FUNCTION
# ============================================================

def get_setting(name, default=None):
    """
    Gets a configuration value.

    Priority:
    1. Environment variable
    2. local.settings.json
    3. Default value
    """

    value = os.environ.get(name)

    if value:
        return value

    value = LOCAL_SETTINGS.get(name)

    if value:
        return value

    return default


# ============================================================
# AZURE STORAGE
# ============================================================

STORAGE_CONNECTION_STRING = get_setting(
    "STORAGE_CONNECTION_STRING"
)


BLOB_CONTAINER = get_setting(
    "BLOB_CONTAINER",
    "iot-telemetry"
)


# ============================================================
# AZURE IOT HUB
# ============================================================

IOT_CONNECTION_STRING = get_setting(
    "IOT_CONNECTION_STRING"
)

# import os


# STORAGE_CONNECTION_STRING = os.environ.get(
#     "STORAGE_CONNECTION_STRING"
# )

# BLOB_CONTAINER = os.environ.get(
#     "BLOB_CONTAINER",
#     "iot-telemetry"
# )

# import os


# STORAGE_CONNECTION_STRING = os.getenv(
#     "STORAGE_CONNECTION_STRING"
# )

# BLOB_CONTAINER = os.getenv(
#     "BLOB_CONTAINER",
#     "sensor-data"
# )

# IOTHUB_CONNECTION = os.getenv(
#     "IOTHUB_CONNECTION"
# )