import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import type { AnalyzeResponse } from "../api/analyze";

export default function AnalysisResult({ result }: { result: AnalyzeResponse }) {
  const style = result.risk_level === "HIGH" ? "border-rose-500/40 bg-rose-500/10 text-rose-200"
    : result.risk_level === "MEDIUM" ? "border-amber-400/40 bg-amber-400/10 text-amber-100"
      : "border-cyan-400/30 bg-cyan-400/10 text-cyan-100";
  return <section aria-live="polite" className={`mt-6 rounded-2xl border p-6 ${style}`}>
    <div className="flex items-center gap-3">{result.risk_level === "LOW" ? <CheckCircle2 size={25} /> : <ShieldAlert size={25} />}
      <div><p className="text-xs uppercase tracking-widest opacity-75">Automated check</p><h2 className="text-2xl font-bold">{result.risk_level} risk indicators</h2></div>
    </div>
    <p className="mt-4 text-sm text-white/90">{result.explanation}</p>
    {result.ml.available && <p className="mt-2 text-xs">ML model: {result.ml.flagged ? "flagged this message" : "did not flag this message"}</p>}
    {!result.ml.available && <p className="mt-2 text-xs opacity-75">ML model unavailable; rule checks are shown.</p>}
    {result.indicators.length ? <ul className="mt-5 space-y-3">{result.indicators.map((item, i) => <li key={`${item.code}-${i}`} className="rounded-xl bg-black/20 p-4">
      <div className="flex gap-2 items-start"><AlertTriangle size={18} className="mt-0.5 shrink-0" /><div><p className="font-semibold">{item.code.replaceAll("_", " ")}</p><p className="mt-1 text-sm text-white/80">{item.reason}</p>{item.evidence && <p className="mt-2 break-all text-xs opacity-70">Found in: {item.evidence}</p>}</div></div>
    </li>)}</ul> : <p className="mt-4 rounded-xl bg-black/20 p-4 text-sm">No warning signs were detected. This does not verify the site or request is safe.</p>}
    {!!result.actions.length && <div className="mt-5"><h3 className="font-semibold">What to do</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{result.actions.map((a, i) => <li key={i}>{a}</li>)}</ul></div>}
    {!!result.sources.length && <div className="mt-5"><h3 className="font-semibold">Sources</h3><ul className="mt-2 space-y-1 text-sm">{result.sources.map(s => <li key={s.url}><a className="underline" href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}</ul></div>}
    <p className="mt-5 text-xs opacity-75">{result.disclaimer}</p>
  </section>;
}
