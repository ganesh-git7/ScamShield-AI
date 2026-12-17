import logging
import re

from fastapi import APIRouter, HTTPException

from app.detection.rules import analyze_rules
from app.ml.model import predict
from app.rag.guidance import get_guidance
from app.schemas import AnalyzeRequest, AnalyzeResponse

router = APIRouter(prefix="/api")
log = logging.getLogger("scamshield")

FALLBACK = {
    "explanation": "Detailed guidance is unavailable. Review the listed indicators.",
    "actions": ["Do not share OTPs, PINs or passwords",
                "Verify through an official website or phone number"],
    "sources": [],
}


def redact(text: str) -> str:
    """Basic masking: emails, and any run of 4+ digits (spaces/dashes allowed)."""
    text = re.sub(r"\S+@\S+", "[EMAIL/UPI]", text)
    return re.sub(r"\d(?:[ -]?\d){3,}", "[NUMBER]", text)


def risk_level(indicators: list[dict], flagged: bool) -> str:
    severities = [i["severity"] for i in indicators]
    if "critical" in severities or severities.count("medium") >= 2:
        return "HIGH"
    if severities or flagged:
        return "MEDIUM"
    return "LOW"


@router.post("/analyze", response_model=AnalyzeResponse)
def analyze(req: AnalyzeRequest):
    if req.type == "url":
        candidate = req.content.strip()
        parsed = candidate if "://" in candidate else f"https://{candidate}"
        try:
            from urllib.parse import urlsplit
            parts = urlsplit(parsed)
            if parts.scheme not in {"http", "https"} or not parts.hostname or "." not in parts.hostname:
                raise ValueError("invalid host")
        except ValueError:
            raise HTTPException(status_code=422, detail="Enter a valid website link.") from None

    indicators = analyze_rules(req.content, req.type)

    prediction = None
    if req.type == "message":
        try:
            prediction = predict(req.content)
        except Exception as e:
            log.warning("ML failed: %s", type(e).__name__)

    guidance = None
    try:
        safe = [{**i, "evidence": redact(i["evidence"])} for i in indicators]
        guidance = get_guidance(redact(req.content), safe)
    except Exception as e:
        log.warning("Guidance failed: %s", type(e).__name__)

    return {
        "risk_level": risk_level(indicators, bool(prediction)),
        "indicators": indicators,
        "ml": {"available": prediction is not None, "flagged": bool(prediction)},
        **(guidance or FALLBACK),
        "guidance_status": "ok" if guidance else "fallback",
        "disclaimer": "Automated check. LOW does not mean safe.",
    }
