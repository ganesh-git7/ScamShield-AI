
import { ScanSearch } from "lucide-react";

function Analyzer() {
  return (
    <div className="max-w-4xl">
      <p className="text-cyan-400 text-xs font-semibold tracking-widest">
        SCAMSHIELD / ANALYSIS
      </p>
      <h1 className="text-3xl font-bold mt-3">Message Analyzer</h1>
      <p className="text-slate-400 mt-2">
        Check suspicious SMS, WhatsApp messages and job offers.
      </p>

      <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6 mt-8">
        <ScanSearch className="text-cyan-400" size={30} />
        <h2 className="text-xl font-semibold mt-4">
          Analyze suspicious message
        </h2>

        <textarea
          placeholder="Paste your suspicious message here..."
          className="w-full h-40 mt-5 bg-[#080D18] border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-cyan-400 resize-none"
        />

        <button disabled className="mt-4 px-6 py-3 rounded-xl bg-slate-700 text-slate-400 cursor-not-allowed">
          Backend integration pending
        </button>
      </div>
    </div>
  );
}

export default Analyzer;
