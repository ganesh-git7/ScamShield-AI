import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Activity, ArrowUpRight, ChevronRight, LayoutDashboard, Link2, LockKeyhole, ScanLine, ShieldAlert, ShieldCheck } from "lucide-react";
import URLScanner from "./pages/URLScanner";

function Dashboard() {
  return <>
    <header className="mb-10"><p className="text-sm text-slate-400">SCAMSHIELD / OVERVIEW</p><h2 className="text-2xl md:text-3xl font-bold mt-2">Security Dashboard</h2></header>
    <section className="rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-[#10243B] to-[#101827] p-7 md:p-10 mb-8">
      <div className="max-w-2xl"><span className="text-cyan-400 text-xs font-semibold tracking-widest">LINK AND PAYMENT PROTECTION</span>
        <h3 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">Pause before you pay.<span className="text-cyan-400"> Check the link.</span></h3>
        <p className="text-slate-400 mt-4 leading-relaxed">Look for suspicious link patterns and payment pressure before opening a link or sharing sensitive details.</p>
        <Link to="/url-scanner" className="mt-7 bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl inline-flex items-center gap-2"><ScanLine size={19} />Check a link<ChevronRight size={18} /></Link>
      </div>
    </section>
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-9">
      <Link to="/url-scanner" className="bg-[#101827] border border-slate-800 rounded-2xl p-6 hover:border-cyan-400/40 transition"><Link2 className="text-violet-400" size={27}/><h4 className="font-semibold mt-5">Suspicious link check</h4><p className="text-sm text-slate-400 mt-2">Check a pasted link for warning signs.</p><div className="flex justify-end mt-4"><ArrowUpRight className="text-slate-500" size={19}/></div></Link>
      <Link to="/url-scanner" className="bg-[#101827] border border-slate-800 rounded-2xl p-6 hover:border-cyan-400/40 transition"><ShieldAlert className="text-amber-400" size={27}/><h4 className="font-semibold mt-5">Payment trap warning</h4><p className="text-sm text-slate-400 mt-2">Paste a message link to check for payment pressure and requests for sensitive details.</p><div className="flex justify-end mt-4"><ArrowUpRight className="text-slate-500" size={19}/></div></Link>
    </section>
    <section className="bg-[#101827] border border-slate-800 rounded-2xl p-6"><div className="flex items-center gap-3"><Activity className="text-cyan-400"/><h3 className="font-bold text-lg">Stay protected</h3></div><p className="text-sm text-slate-400 mt-3">Never share OTPs, PINs, passwords, or banking details with someone who contacted you. Verify requests through an official channel.</p></section>
    <footer className="text-center text-xs text-slate-600 mt-10">ScamShield · Automated checks can miss threats. A low warning score does not mean a link is safe.</footer>
  </>;
}

function AppShell() {
  const nav = [
    { to: "/", name: "Dashboard", icon: LayoutDashboard },
    { to: "/url-scanner", name: "URL Scanner", icon: Link2 },
  ];
  return <div className="min-h-screen bg-[#080D18] text-white flex">
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-slate-800 bg-[#0B1220] p-6">
      <Link to="/" className="flex items-center gap-3 mb-12"><span className="bg-cyan-400/10 p-2 rounded-xl"><ShieldCheck className="text-cyan-400" size={30}/></span><span><strong className="block text-xl">ScamShield</strong><small className="text-xs text-slate-500">LINK & PAYMENT CHECK</small></span></Link>
      <p className="text-xs text-slate-500 font-semibold mb-4">MAIN MENU</p><nav className="space-y-2">{nav.map(({to,name,icon:Icon})=><Link key={to} to={to} className="w-full flex items-center gap-3 p-3 rounded-xl text-sm text-slate-300 hover:bg-slate-800 hover:text-white"><Icon size={19}/>{name}</Link>)}</nav>
      <div className="mt-auto border border-slate-800 rounded-xl p-4"><LockKeyhole className="text-cyan-400 mb-3" size={22}/><p className="font-semibold text-sm">Stay protected</p><p className="text-xs text-slate-500 mt-2">Verify using official channels.</p></div>
    </aside>
    <main className="flex-1 min-w-0 p-5 md:p-9"><div className="md:hidden mb-6"><Link to="/" className="font-bold text-lg text-cyan-300">ScamShield</Link><nav className="flex gap-3 mt-3">{nav.map(({to,name})=><Link key={to} to={to} className="text-sm text-slate-300 underline">{name}</Link>)}</nav></div><Routes><Route path="/" element={<Dashboard/>}/><Route path="/url-scanner" element={<URLScanner/>}/><Route path="*" element={<Dashboard/>}/></Routes></main>
  </div>;
}

function App() { return <BrowserRouter><AppShell/></BrowserRouter>; }

export default App;
