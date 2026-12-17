
import {
  History,
  Link2,
  CreditCard,
  Search,
  ShieldCheck,
  Clock,
  FileSearch,
} from "lucide-react";

function ScanHistory() {
  return (
    <div className="max-w-6xl">
      <p className="text-cyan-400 text-xs font-semibold tracking-widest">
        SCAMSHIELD / ACTIVITY
      </p>

      <h1 className="text-3xl font-bold mt-3">
        Scan History
      </h1>

      <p className="text-slate-400 mt-2">
        View your previously analyzed URLs and payment requests.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-5">
          <History className="text-cyan-400" size={25} />
          <p className="text-slate-400 text-sm mt-4">Total Scans</p>
          <h2 className="text-2xl font-bold mt-1">0</h2>
        </div>

        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-5">
          <Link2 className="text-violet-400" size={25} />
          <p className="text-slate-400 text-sm mt-4">URL Scans</p>
          <h2 className="text-2xl font-bold mt-1">0</h2>
        </div>

        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-5">
          <CreditCard className="text-emerald-400" size={25} />
          <p className="text-slate-400 text-sm mt-4">Payment Checks</p>
          <h2 className="text-2xl font-bold mt-1">0</h2>
        </div>
      </div>

      <div className="bg-[#101827] border border-slate-800 rounded-2xl mt-8 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <p className="text-sm text-slate-400 mt-1">
              Your recent security checks will appear here.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#080D18] border border-slate-700 rounded-xl px-4 py-2">
            <Search size={17} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search history..."
              className="bg-transparent outline-none text-sm text-white w-full md:w-40"
              disabled
            />
          </div>
        </div>

        <div className="mt-8 border border-dashed border-slate-700 rounded-xl p-10 text-center">
          <div className="bg-slate-800/70 w-fit mx-auto p-4 rounded-full">
            <FileSearch className="text-slate-400" size={30} />
          </div>

          <h3 className="font-semibold mt-5">
            No scan history yet
          </h3>

          <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto">
            Your URL scans and payment checks will appear here
            once scan history storage is connected.
          </p>

          <div className="flex items-center justify-center gap-2 text-xs text-emerald-400 mt-5">
            <ShieldCheck size={16} />
            Ready for future backend integration
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 mt-6 bg-cyan-400/5 border border-cyan-400/20 rounded-xl p-4">
        <Clock className="text-cyan-400 shrink-0" size={20} />
        <p className="text-xs text-slate-400 leading-relaxed">
          Scan history storage is not connected yet. This page
          currently displays an empty state until backend
          integration is completed.
        </p>
      </div>
    </div>
  );
}

export default ScanHistory;
