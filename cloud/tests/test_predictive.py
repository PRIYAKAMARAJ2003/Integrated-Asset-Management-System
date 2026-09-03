from predictive import calculate_health_score


def test_health_score_exists():
    asset = {
        "Temperature": 72.5,
        "Vibration": 2.1,
        "Power": 85.4,
        "Fuel": 78
    }

    score = calculate_health_score(asset)

    assert score is not None
    assert 0 <= score <= 100


def test_critical_asset_has_low_health():
    asset = {
        "Temperature": 85.7,
        "Vibration": 6.2,
        "Power": 96.4,
        "Fuel": 49
    }

    score = calculate_health_score(asset)

    assert score < 60