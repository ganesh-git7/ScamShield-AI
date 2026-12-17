import type { AnalyzeResponse } from "./analyze";

export type ScanType = "url" | "message" | "payment";
export type ScanRecord = { type: ScanType; riskLevel: AnalyzeResponse["risk_level"]; time: string };

const STORAGE_KEY = "scamshield.scan-history.v1";
const HISTORY_EVENT = "scamshield:history-updated";

export function readHistory(): ScanRecord[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item): ScanRecord[] => {
      if (!item || !["url", "message", "payment"].includes(item.type) ||
          !["LOW", "MEDIUM", "HIGH"].includes(item.riskLevel) || typeof item.time !== "string") return [];
      // Rebuild each record explicitly so legacy or malformed extra fields (including text) are never retained.
      return [{ type: item.type, riskLevel: item.riskLevel, time: item.time } as ScanRecord];
    });
  } catch { return []; }
}

export function saveScan(type: ScanType, riskLevel: ScanRecord["riskLevel"]): void {
  const next = [{ type, riskLevel, time: new Date().toISOString() }, ...readHistory()].slice(0, 100);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(HISTORY_EVENT));
  } catch { /* Scanning should still work if browser storage is unavailable. */ }
}

export function clearHistory(): void {
  try { localStorage.removeItem(STORAGE_KEY); } finally { window.dispatchEvent(new Event(HISTORY_EVENT)); }
}

export function onHistoryChange(callback: () => void): () => void {
  window.addEventListener(HISTORY_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(HISTORY_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
