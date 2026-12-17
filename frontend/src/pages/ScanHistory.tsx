import { useCallback, useEffect, useState } from "react";
import { CreditCard, History, Link2, MessageSquareText, Trash2 } from "lucide-react";
import { clearHistory, onHistoryChange, readHistory } from "../api/history";
import type { ScanRecord, ScanType } from "../api/history";

const labels: Record<ScanType, string> = { url: "URL scan", message: "Message analysis", payment: "Payment check" };

export default function ScanHistory() {
  const [records, setRecords] = useState<ScanRecord[]>([]);
  const refresh = useCallback(() => setRecords(readHistory()), []);
  useEffect(() => { refresh(); return onHistoryChange(refresh); }, [refresh]);

  const count = (type: ScanType) => records.filter(record => record.type === type).length;
  const cards = [
    { title: "URL Scans", value: count("url"), icon: Link2, color: "text-violet-400" },
    { title: "Message Checks", value: count("message"), icon: MessageSquareText, color: "text-cyan-400" },
    { title: "Payment Checks", value: count("payment"), icon: CreditCard, color: "text-emerald-400" },
  ];

  return <div className="max-w-6xl">
    <p className="text-cyan-400 text-xs font-semibold tracking-widest">SCAMSHIELD / ACTIVITY</p>
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
      <div><h1 className="text-3xl font-bold">Scan History</h1><p className="mt-2 text-slate-400">Only scan type, risk level and time are saved on this device.</p></div>
      <button type="button" onClick={() => { clearHistory(); refresh(); }} disabled={!records.length} className="inline-flex items-center gap-2 rounded-xl border border-rose-400/30 px-4 py-2 text-sm text-rose-300 hover:bg-rose-400/10 disabled:cursor-not-allowed disabled:opacity-40"><Trash2 size={17} />Clear history</button>
    </div>
    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
      <div className="rounded-2xl border border-slate-800 bg-[#101827] p-5"><History className="text-cyan-400" size={25} /><p className="mt-4 text-sm text-slate-400">Total Scans</p><h2 className="mt-1 text-2xl font-bold">{records.length}</h2></div>
      {cards.map(({ title, value, icon: Icon, color }) => <div key={title} className="rounded-2xl border border-slate-800 bg-[#101827] p-5"><Icon className={color} size={25} /><p className="mt-4 text-sm text-slate-400">{title}</p><h2 className="mt-1 text-2xl font-bold">{value}</h2></div>)}
    </div>
    <section className="mt-8 rounded-2xl border border-slate-800 bg-[#101827] p-6">
      <h2 className="text-xl font-semibold">Recent Activity</h2>
      {records.length ? <ul className="mt-5 divide-y divide-slate-800">{records.map((record, index) => <li key={`${record.time}-${index}`} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
        <div><p className="font-medium">{labels[record.type]}</p><time className="mt-1 block text-sm text-slate-400" dateTime={record.time}>{new Date(record.time).toLocaleString()}</time></div>
        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${record.riskLevel === "HIGH" ? "border-rose-400/30 bg-rose-400/10 text-rose-300" : record.riskLevel === "MEDIUM" ? "border-amber-400/30 bg-amber-400/10 text-amber-200" : "border-cyan-400/30 bg-cyan-400/10 text-cyan-200"}`}>{record.riskLevel} risk</span>
      </li>)}</ul> : <div className="mt-6 rounded-xl border border-dashed border-slate-700 p-10 text-center"><History className="mx-auto text-slate-500" size={30} /><h3 className="mt-4 font-semibold">No scans saved yet</h3><p className="mt-2 text-sm text-slate-400">Completed URL, message and payment checks will appear here. Scan text is never stored.</p></div>}
    </section>
  </div>;
}
