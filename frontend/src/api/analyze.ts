export type AnalyzeResponse = {
  risk_level: "LOW" | "MEDIUM" | "HIGH";
  indicators: { code: string; severity: "critical" | "medium"; reason: string; evidence: string }[];
  ml: { available: boolean; flagged: boolean };
  explanation: string;
  actions: string[];
  sources: { title: string; url: string }[];
  guidance_status: "ok" | "fallback";
  disclaimer: string;
};

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/$/, "");

export async function analyze(type: "url" | "message", content: string, signal?: AbortSignal): Promise<AnalyzeResponse> {
  const response = await fetch(`${API_URL}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, content }),
    signal,
  });
  if (!response.ok) {
    let message = `Analysis failed (${response.status}).`;
    try {
      const body = await response.json() as { detail?: string };
      if (body.detail) message = body.detail;
    } catch { /* Use the HTTP status message. */ }
    throw new Error(message);
  }
  return await response.json() as AnalyzeResponse;
}
