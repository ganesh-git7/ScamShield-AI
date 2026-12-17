
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link2, LoaderCircle } from "lucide-react";
import { analyze } from "../api/analyze";
import type { AnalyzeResponse } from "../api/analyze";
import AnalysisResult from "../components/AnalysisResult";
import { saveScan } from "../api/history";

function URLScanner() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);
  const activeRequest = useRef<AbortController | null>(null);

  function cancelActiveScan() {
    requestId.current += 1;
    activeRequest.current?.abort();
    activeRequest.current = null;
    setLoading(false);
  }

  function clearScan() {
    cancelActiveScan();
    setUrl("");
    setMessage("");
    setResult(null);
    setError("");
  }

  async function scan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    cancelActiveScan();
    const currentRequestId = requestId.current;
    setError("");
    setResult(null);
    let parsed: URL;
    try {
      parsed = new URL(/^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`);
      if (!parsed.hostname.includes(".")) throw new Error("Enter a complete website domain.");
    } catch {
      setError("Enter a valid website link, such as example.com or https://example.com.");
      return;
    }

    setLoading(true);
    const controller = new AbortController();
    activeRequest.current = controller;
    try {
      const analysis = await analyze(message.trim() ? "message" : "url", message.trim() ? `${message.trim()}\n${parsed.href}` : parsed.href, controller.signal);
      if (currentRequestId !== requestId.current) return;
      saveScan("url", analysis.risk_level);
      setResult(analysis);
    } catch (cause) {
      if (currentRequestId !== requestId.current) return;
      setError(cause instanceof TypeError
        ? "Could not reach the ScamShield service. Check your connection and try again."
        : cause instanceof Error ? cause.message : "Could not scan this link. Try again.");
    } finally {
      if (currentRequestId === requestId.current) {
        activeRequest.current = null;
        setLoading(false);
      }
    }
  }

  return (
    <div className="max-w-4xl">
      <p className="text-cyan-400 text-xs font-semibold tracking-widest">
        SCAMSHIELD / URL SECURITY
      </p>
      <h1 className="text-3xl font-bold mt-3">URL Scanner</h1>
      <p className="text-slate-400 mt-2">
        Check a link for warning signs before opening it or entering payment details.
      </p>

      <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6 mt-8">
        <Link2 className="text-violet-400" size={30} />
        <h2 className="text-xl font-semibold mt-4">Website link analysis</h2>

        <form onSubmit={scan}>
          <label htmlFor="url-to-scan" className="block text-sm text-slate-300 mt-5 mb-2">Website link</label>
          <input
            id="url-to-scan"
            type="text"
            inputMode="url"
            autoComplete="url"
            value={url}
            onChange={(event) => { cancelActiveScan(); setUrl(event.target.value); setResult(null); setError(""); }}
            placeholder="https://example.com"
            maxLength={5000}
            required
            className="w-full bg-[#080D18] border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-cyan-400"
          />
          <label htmlFor="message-context" className="block text-sm text-slate-300 mt-5 mb-2">Message containing the link (optional)</label>
          <textarea
            id="message-context"
            value={message}
            onChange={(event) => { cancelActiveScan(); setMessage(event.target.value); setResult(null); setError(""); }}
            placeholder="Paste the SMS or message that sent you this link. This helps flag payment pressure and requests for sensitive details."
            maxLength={5000}
            rows={4}
            className="w-full bg-[#080D18] border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-cyan-400 resize-y"
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="submit" disabled={loading} className="px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-semibold disabled:opacity-60 inline-flex items-center gap-2">
              {loading && <LoaderCircle size={18} className="animate-spin" />}
              {loading ? "Checking link…" : "Check link"}
            </button>
            <button type="button" onClick={clearScan} className="px-6 py-3 rounded-xl border border-slate-700 text-slate-200 hover:bg-slate-800">Clear</button>
          </div>
        </form>
        <p className="text-xs text-slate-500 mt-4">Scanning checks link patterns and message context. It cannot confirm that a site is safe.</p>
      </div>

      {error && <div role="alert" className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-200">{error}</div>}
      {result && <AnalysisResult result={result} />}
    </div>
  );
}

export default URLScanner;
