import json
from pathlib import Path


def test_telemetry_file_exists():

    project_root = Path(__file__).resolve().parents[2]

    telemetry_file = (
        project_root
        / "static-data"
        / "telemetry.json"
    )

    assert telemetry_file.exists()


def test_telemetry_schema():

    project_root = Path(__file__).resolve().parents[2]

    telemetry_file = (
        project_root
        / "static-data"
        / "telemetry.json"
    )

    with open(
        telemetry_file,
        "r",
        encoding="utf-8"
    ) as file:

        data = json.load(file)

    assert isinstance(data, list)

    required_fields = {
        "AssetID",
        "AssetName",
        "Category",
        "Temperature",
        "Vibration",
        "Power",
        "Fuel",
        "Status"
    }

    for asset in data:
        assert required_fields.issubset(
            asset.keys()
        )