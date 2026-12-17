
import { useState } from "react";
import type { FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Link2, LoaderCircle, ShieldAlert } from "lucide-react";

type AnalysisResult = {
  risk_level: "LOW" | "MEDIUM" | "HIGH";
  indicators: { code: string; severity: "critical" | "medium"; reason: string; evidence: string }[];
  explanation: string;
  actions: string[];
  sources: { title: string; url: string }[];
  disclaimer: string;
};

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function URLScanner() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function scan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
    try {
      const response = await fetch(`${API_BASE}/api/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: message.trim() ? "message" : "url", content: message.trim() ? `${message.trim()}\n${parsed.href}` : parsed.href }),
      });
      if (!response.ok) throw new Error(`The scanner returned an error (${response.status}). Try again later.`);
      setResult(await response.json() as AnalysisResult);
    } catch (cause) {
      setError(cause instanceof TypeError
        ? "Could not reach the ScamShield service. Check your connection and try again."
        : cause instanceof Error ? cause.message : "Could not scan this link. Try again.");
    } finally {
      setLoading(false);
    }
  }

  const riskStyle = result?.risk_level === "HIGH"
    ? "border-rose-500/40 bg-rose-500/10 text-rose-300"
    : result?.risk_level === "MEDIUM"
      ? "border-amber-400/40 bg-amber-400/10 text-amber-200"
      : "border-cyan-400/30 bg-cyan-400/10 text-cyan-200";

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
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://example.com"
            maxLength={5000}
            required
            className="w-full bg-[#080D18] border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-cyan-400"
          />
          <label htmlFor="message-context" className="block text-sm text-slate-300 mt-5 mb-2">Message containing the link (optional)</label>
          <textarea
            id="message-context"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Paste the SMS or message that sent you this link. This helps flag payment pressure and requests for sensitive details."
            maxLength={5000}
            rows={4}
            className="w-full bg-[#080D18] border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-cyan-400 resize-y"
          />
          <button type="submit" disabled={loading} className="mt-4 px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-semibold disabled:opacity-60 inline-flex items-center gap-2">
            {loading && <LoaderCircle size={18} className="animate-spin" />}
            {loading ? "Checking link…" : "Check link"}
          </button>
        </form>
        <p className="text-xs text-slate-500 mt-4">Scanning checks link patterns and message context. It cannot confirm that a site is safe.</p>
      </div>

      {error && <div role="alert" className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-200">{error}</div>}

      {result && <section aria-live="polite" className={`mt-6 rounded-2xl border p-6 ${riskStyle}`}>
        <div className="flex items-center gap-3">
          {result.risk_level === "LOW" ? <CheckCircle2 size={25} /> : <ShieldAlert size={25} />}
          <div>
            <p className="text-xs uppercase tracking-widest opacity-75">Automated check</p>
            <h2 className="text-2xl font-bold">{result.risk_level} risk indicators</h2>
          </div>
        </div>
        <p className="mt-4 text-sm text-white/90">{result.explanation}</p>
        {result.indicators.length > 0 ? <ul className="mt-5 space-y-3">
          {result.indicators.map((item, index) => <li key={`${item.code}-${index}`} className="rounded-xl bg-black/20 p-4">
            <div className="flex gap-2 items-start"><AlertTriangle size={18} className="mt-0.5 shrink-0" /><div>
              <p className="font-semibold">{item.code.replaceAll("_", " ")}</p>
              <p className="text-sm mt-1 text-white/80">{item.reason}</p>
              {item.evidence && <p className="text-xs mt-2 break-all opacity-70">Found in: {item.evidence}</p>}
            </div></div>
          </li>)}
        </ul> : <p className="mt-4 rounded-xl bg-black/20 p-4 text-sm">No warning signs were detected by these checks. This does not verify the site is safe.</p>}
        {result.actions.length > 0 && <div className="mt-5">
          <h3 className="font-semibold">What to do</h3>
          <ul className="mt-2 list-disc pl-5 space-y-1 text-sm">{result.actions.map((action, index) => <li key={index}>{action}</li>)}</ul>
        </div>}
        {result.sources.length > 0 && <div className="mt-5">
          <h3 className="font-semibold">Sources</h3>
          <ul className="mt-2 space-y-1 text-sm">{result.sources.map((source) => <li key={source.url}><a className="underline" href={source.url} target="_blank" rel="noreferrer">{source.title}</a></li>)}</ul>
        </div>}
        <p className="mt-5 text-xs opacity-75">{result.disclaimer}</p>
      </section>}
    </div>
  );
}

export default URLScanner;
