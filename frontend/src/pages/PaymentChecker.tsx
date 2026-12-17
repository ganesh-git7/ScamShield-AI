import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { AlertCircle, CreditCard, Loader2, LockKeyhole, Search } from "lucide-react";
import { analyze } from "../api/analyze";
import type { AnalyzeResponse } from "../api/analyze";
import AnalysisResult from "../components/AnalysisResult";
import { saveScan } from "../api/history";

export default function PaymentChecker() {
  const [paymentDetails, setPaymentDetails] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const requestId = useRef(0);
  const activeRequest = useRef<AbortController | null>(null);

  function cancelActiveScan() {
    requestId.current += 1;
    activeRequest.current?.abort();
    activeRequest.current = null;
    setLoading(false);
  }

  function clearScan() {
    cancelActiveScan(); setPaymentDetails(""); setError(""); setResult(null);
  }

  async function handleAnalyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); cancelActiveScan(); const currentRequestId = requestId.current; setError(""); setResult(null);
    const details = paymentDetails.trim();
    if (details.length < 10) { setError("Please enter at least 10 characters describing the payment request."); return; }
    setLoading(true);
    const controller = new AbortController(); activeRequest.current = controller;
    try { const analysis = await analyze("message", details, controller.signal); if (currentRequestId !== requestId.current) return; saveScan("payment", analysis.risk_level); setResult(analysis); }
    catch (e) { if (currentRequestId !== requestId.current) return; setError(e instanceof TypeError ? "Could not reach the ScamShield service. Check that the backend is running." : e instanceof Error ? e.message : "Could not analyze this request."); }
    finally { if (currentRequestId === requestId.current) { activeRequest.current = null; setLoading(false); } }
  }

  return <div className="max-w-4xl">
    <p className="text-cyan-400 text-xs font-semibold tracking-widest">SCAMSHIELD / PAYMENT SECURITY</p>
    <h1 className="mt-3 text-3xl font-bold">Payment Fraud Checker</h1>
    <p className="mt-2 text-slate-400">Check suspicious payment requests before making a transaction.</p>
    <div className="mt-8 rounded-2xl border border-slate-800 bg-[#101827] p-6 md:p-8">
      <CreditCard className="text-emerald-400" size={30} />
      <h2 className="mt-5 text-xl font-semibold">Payment Request Analysis</h2>
      <p className="mt-2 text-sm text-slate-400">Paste the suspicious payment message or describe the request you received.</p>
      <form onSubmit={handleAnalyze}>
        <label htmlFor="payment-details" className="mt-6 block text-sm font-medium text-slate-300">Payment Request Details</label>
        <textarea id="payment-details" value={paymentDetails} onChange={e => { cancelActiveScan(); setPaymentDetails(e.target.value); setError(""); setResult(null); }} maxLength={5000} rows={6} required placeholder="Example: Someone asks for an advance fee to release a prize..." className="mt-2 w-full resize-y rounded-xl border border-slate-700 bg-[#080D18] p-4 text-sm text-white outline-none focus:border-emerald-400" />
        {error && <div role="alert" className="mt-4 flex items-center gap-2 text-sm text-red-400"><AlertCircle size={18} />{error}</div>}
        <div className="mt-5 flex flex-wrap gap-3"><button type="submit" disabled={loading} className="flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-slate-950 disabled:opacity-60">
          {loading ? <><Loader2 size={19} className="animate-spin" />Analyzing…</> : <><Search size={19} />Analyze Payment Request</>}
        </button><button type="button" onClick={clearScan} className="rounded-xl border border-slate-700 px-6 py-3 text-slate-200 hover:bg-slate-800">Clear</button></div>
      </form>
      {result && <AnalysisResult result={result} />}
    </div>
    <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4"><LockKeyhole className="shrink-0 text-amber-400" size={21} /><p className="text-xs leading-relaxed text-slate-400">Never enter actual OTPs, UPI PINs, passwords, card security codes or bank credentials. This checks suspicious requests, not your bank account.</p></div>
    <p className="mt-5 text-xs text-slate-500">Automated checks can miss scams. LOW risk does not mean a request is safe.</p>
  </div>;
}
