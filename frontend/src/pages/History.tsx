
import { History as HistoryIcon } from "lucide-react";

function HistoryPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Scan History</h1>
      <p className="text-slate-400 mt-2">
        View your previous security analyses.
      </p>

      <div className="mt-8 bg-[#101827] border border-slate-800 rounded-2xl p-10 text-center">
        <HistoryIcon className="mx-auto text-cyan-400" size={35} />
        <h2 className="font-semibold mt-4">No scan history yet</h2>
        <p className="text-slate-500 text-sm mt-2">
          Your completed scans will appear here.
        </p>
      </div>
    </div>
  );
}

export default HistoryPage;
