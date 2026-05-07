# utils/calculator.py
# ──────────────────────────────────────────────────────────────
# All NPK calculation logic lives here (separated from routes).
# ──────────────────────────────────────────────────────────────

# Unit → acres conversion factors
UNIT_TO_ACRES = {
    "acre":    1.0,
    "hectare": 2.47,
    "bigha":   0.25,   # approximate
}

# Base NPK per acre (kg)
BASE_N = 100
BASE_P = 50
BASE_K = 50

# Stage multipliers: (N, P, K)
STAGE_MULTIPLIERS = {
    "nursery":    (0.4, 0.4, 0.4),
    "vegetative": (1.0, 0.8, 0.8),
    "flowering":  (0.8, 1.3, 0.9),
    "fruiting":   (0.8, 0.8, 1.3),
}


def to_acres(land_size: float, unit: str) -> float:
    """Convert land_size in given unit to acres."""
    factor = UNIT_TO_ACRES.get(unit, 1.0)
    return round(land_size * factor, 3)


def calculate_npk(acres: float, stage: str) -> dict:
    """
    Return dict with N, P, K values (kg) and bar widths (%).
    Bar widths are relative to the largest of the three values.
    """
    n_m, p_m, k_m = STAGE_MULTIPLIERS.get(stage, (1.0, 1.0, 1.0))
    n = round(BASE_N * acres * n_m, 1)
    p = round(BASE_P * acres * p_m, 1)
    k = round(BASE_K * acres * k_m, 1)

    max_val = max(n, p, k, 1)
    return {
        "n": n, "p": p, "k": k,
        "n_bar": min(int(n / max_val * 100), 100),
        "p_bar": min(int(p / max_val * 100), 100),
        "k_bar": min(int(k / max_val * 100), 100),
    }