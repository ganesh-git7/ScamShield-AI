"""Optional message classifier loader.

The rules engine remains the primary explainable detector. This model is an
optional signal and is disabled unless a compatible trained artifact exists.
"""

from pathlib import Path

_MODEL = None
_ATTEMPTED = False


def _load_model():
    global _MODEL, _ATTEMPTED
    if _ATTEMPTED:
        return _MODEL
    _ATTEMPTED = True
    try:
        import joblib

        model_path = Path(__file__).resolve().parents[2] / "models" / "scam_model.pkl"
        if model_path.is_file():
            _MODEL = joblib.load(model_path)
    except Exception:
        _MODEL = None
    return _MODEL


def predict(text: str) -> bool | None:
    model = _load_model()
    if model is None:
        return None
    try:
        result = model.predict([text])[0]
        return str(result).strip().lower() in {"scam", "spam", "fraud", "1", "true"}
    except Exception:
        return None
