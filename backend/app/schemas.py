from typing import Literal
from pydantic import BaseModel, ConfigDict, Field


class AnalyzeRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    type: Literal["message", "url"]
    content: str = Field(min_length=1, max_length=5000)


class Indicator(BaseModel):
    code: str
    severity: Literal["critical", "medium"]
    reason: str
    evidence: str


class MLResult(BaseModel):
    available: bool
    flagged: bool


class Source(BaseModel):
    title: str
    url: str


class AnalyzeResponse(BaseModel):
    risk_level: Literal["LOW", "MEDIUM", "HIGH"]
    indicators: list[Indicator]
    ml: MLResult
    explanation: str
    actions: list[str]
    sources: list[Source]
    guidance_status: Literal["ok", "fallback"]
    disclaimer: str
