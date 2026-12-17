
import { Link2 } from "lucide-react";

function URLScanner() {
  return (
    <div className="max-w-4xl">
      <p className="text-cyan-400 text-xs font-semibold tracking-widest">
        SCAMSHIELD / URL SECURITY
      </p>
      <h1 className="text-3xl font-bold mt-3">URL Scanner</h1>
      <p className="text-slate-400 mt-2">
        Inspect suspicious website links before trusting them.
      </p>

      <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6 mt-8">
        <Link2 className="text-violet-400" size={30} />
        <h2 className="text-xl font-semibold mt-4">Website link analysis</h2>

        <input
          type="url"
          placeholder="https://example.com"
          className="w-full mt-5 bg-[#080D18] border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-cyan-400"
        />

        <button disabled className="mt-4 px-6 py-3 rounded-xl bg-slate-700 text-slate-400 cursor-not-allowed">
          Backend integration pending
        </button>
      </div>
    </div>
  );
}

export default URLScanner;
