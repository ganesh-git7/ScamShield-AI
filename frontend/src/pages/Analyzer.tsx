import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { AlertCircle, LoaderCircle, ScanSearch } from "lucide-react";
import { analyze } from "../api/analyze";
import type { AnalyzeResponse } from "../api/analyze";
import AnalysisResult from "../components/AnalysisResult";
import { saveScan } from "../api/history";

export default function Analyzer() {
  const [content, setContent] = useState("");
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
    cancelActiveScan(); setContent(""); setResult(null); setError("");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); cancelActiveScan(); const currentRequestId = requestId.current; setError(""); setResult(null);
    if (content.trim().length < 10) { setError("Enter at least 10 characters to analyze."); return; }
    setLoading(true);
    const controller = new AbortController(); activeRequest.current = controller;
    try { const analysis = await analyze("message", content.trim(), controller.signal); if (currentRequestId !== requestId.current) return; saveScan("message", analysis.risk_level); setResult(analysis); }
    catch (e) { if (currentRequestId !== requestId.current) return; setError(e instanceof TypeError ? "Could not reach the ScamShield service. Check that the backend is running." : e instanceof Error ? e.message : "Could not analyze this message."); }
    finally { if (currentRequestId === requestId.current) { activeRequest.current = null; setLoading(false); } }
  }
  return <div className="max-w-4xl">
    <p className="text-cyan-400 text-xs font-semibold tracking-widest">SCAMSHIELD / ANALYSIS</p>
    <h1 className="mt-3 text-3xl font-bold">Message Analyzer</h1>
    <p className="mt-2 text-slate-400">Check suspicious SMS, WhatsApp messages and job offers.</p>
    <form onSubmit={submit} className="mt-8 rounded-2xl border border-slate-800 bg-[#101827] p-6">
      <ScanSearch className="text-cyan-400" size={30} /><h2 className="mt-4 text-xl font-semibold">Analyze suspicious message</h2>
      <label htmlFor="message-to-analyze" className="sr-only">Suspicious message</label>
      <textarea id="message-to-analyze" value={content} onChange={e => { cancelActiveScan(); setContent(e.target.value); setResult(null); setError(""); }} maxLength={5000} required rows={7} placeholder="Paste a suspicious message here. Remove personal or banking details first." className="mt-5 w-full resize-y rounded-xl border border-slate-700 bg-[#080D18] p-4 text-white outline-none focus:border-cyan-400" />
      {error && <div role="alert" className="mt-4 flex items-center gap-2 text-sm text-red-400"><AlertCircle size={18} />{error}</div>}
      <div className="mt-4 flex flex-wrap gap-3"><button disabled={loading} className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 disabled:opacity-60">{loading && <LoaderCircle size={18} className="animate-spin" />}{loading ? "Analyzing…" : "Analyze message"}</button><button type="button" onClick={clearScan} className="rounded-xl border border-slate-700 px-6 py-3 text-slate-200 hover:bg-slate-800">Clear</button></div>
    </form>
    {result && <AnalysisResult result={result} />}
    <p className="mt-5 text-xs text-slate-500">Automated checks can miss scams. LOW risk does not mean a message is safe.</p>
  </div>;
}
