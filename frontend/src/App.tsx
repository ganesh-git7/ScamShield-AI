import URLScanner from "./pages/URLScanner";
import PaymentChecker from "./pages/PaymentChecker";
import ScanHistory from "./pages/ScanHistory";
import SafetyCenter from "./pages/SafetyCenter";
import Analyzer from "./pages/Analyzer";
import {
  ShieldCheck,
  LayoutDashboard,
  Link2,
  CreditCard,
  History,
  BookOpen,
  ArrowUpRight,
  ShieldAlert,
  ScanLine,
  ChevronRight,
  LockKeyhole,
  Activity,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

import {
  Routes,
  Route,
  NavLink,
  useNavigate,
} from "react-router-dom";

// SIDEBAR
function Sidebar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "URL Scanner",
      path: "/url-scanner",
      icon: Link2,
    },
    { name: "Message Analyzer", path: "/analyzer", icon: ScanLine },
    {
      name: "Payment Checker",
      path: "/payment-checker",
      icon: CreditCard,
    },
    {
      name: "Scan History",
      path: "/history",
      icon: History,
    },
    {
      name: "Safety Center",
      path: "/safety",
      icon: BookOpen,
    },
  ];

  const links = menuItems.map((item) => {
    const Icon = item.icon;
    return <NavLink key={item.path} to={item.path} end={item.path === "/"} onClick={() => setMobileMenuOpen(false)} className={({ isActive }) =>
      `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${isActive ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/20" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`
    }><Icon size={19} />{item.name}</NavLink>;
  });

  return (
    <>
    <div className="fixed inset-x-0 top-0 z-30 border-b border-slate-800 bg-[#0B1220] p-3 md:hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-white"><ShieldCheck className="text-cyan-400" size={24} /><span className="font-bold">ScamShield</span></div>
        <button type="button" aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(open => !open)} className="rounded-lg border border-slate-700 p-2 text-slate-200">
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {mobileMenuOpen && <nav aria-label="Main menu" className="mt-3 grid grid-cols-2 gap-2">{links}</nav>}
    </div>
    <aside className="hidden w-64 min-h-screen flex-col border-r border-slate-800 bg-[#0B1220] p-5 md:flex">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-cyan-400/10 p-2 rounded-xl">
          <ShieldCheck className="text-cyan-400" size={28} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">
            ScamShield
          </h1>
          <p className="text-xs text-slate-500">
            AI Security Platform
          </p>
        </div>
      </div>

      <p className="text-xs text-slate-500 font-semibold tracking-widest mb-4">
        MAIN MENU
      </p>

      <nav aria-label="Main menu" className="space-y-2">{links}</nav>

      <div className="mt-auto bg-[#101827] border border-slate-800 rounded-xl p-4">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck size={18} />
          <span className="text-sm font-semibold">
            Stay Protected
          </span>
        </div>

        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
          Think before you click. Always verify suspicious links
          and payment requests.
        </p>
      </div>
    </aside>
    </>
  );
}

// DASHBOARD
function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl">
      <p className="text-cyan-400 text-xs font-semibold tracking-widest">
        SCAMSHIELD / DASHBOARD
      </p>

      <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">
            Think Before You Click.
            <span className="text-cyan-400"> Stay Protected.</span>
          </h1>

          <p className="text-slate-400 mt-3">
            Your digital safety starts with one smart check.
          </p>
        </div>

        <button
          onClick={() => navigate("/url-scanner")}
          className="flex items-center justify-center gap-2 bg-cyan-400 text-slate-950 font-semibold px-5 py-3 rounded-xl hover:bg-cyan-300 transition"
        >
          <ScanLine size={19} />
          Start Security Scan
          <ArrowUpRight size={18} />
        </button>
      </div>

      {/* FEATURE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <button
          onClick={() => navigate("/url-scanner")}
          className="text-left bg-[#101827] border border-slate-800 rounded-2xl p-6 hover:border-cyan-400/50 transition"
        >
          <div className="bg-violet-400/10 w-fit p-3 rounded-xl">
            <Link2 className="text-violet-400" size={28} />
          </div>

          <h2 className="text-xl font-semibold mt-5">
            URL Fraud Detection
          </h2>

          <p className="text-sm text-slate-400 mt-2">
            Inspect suspicious website links before opening
            or trusting them.
          </p>

          <div className="flex items-center justify-between mt-6 text-cyan-400 text-sm font-semibold">
            Scan URL
            <ChevronRight size={20} />
          </div>
        </button>

        <button
          onClick={() => navigate("/payment-checker")}
          className="text-left bg-[#101827] border border-slate-800 rounded-2xl p-6 hover:border-emerald-400/50 transition"
        >
          <div className="bg-emerald-400/10 w-fit p-3 rounded-xl">
            <CreditCard className="text-emerald-400" size={28} />
          </div>

          <h2 className="text-xl font-semibold mt-5">
            Payment Fraud Detection
          </h2>

          <p className="text-sm text-slate-400 mt-2">
            Check suspicious payment requests and identify
            common warning signs.
          </p>

          <div className="flex items-center justify-between mt-6 text-emerald-400 text-sm font-semibold">
            Check Payment
            <ChevronRight size={20} />
          </div>
        </button>
      </div>

      {/* SECURITY CHECKLIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-amber-400" size={25} />
            <h2 className="font-semibold text-lg">
              Security Checklist
            </h2>
          </div>

          <ul className="text-sm text-slate-400 mt-5 space-y-4">
            <li className="flex items-start gap-3">
              <ShieldCheck className="text-emerald-400 shrink-0" size={18} />
              Verify website addresses before opening links.
            </li>

            <li className="flex items-start gap-3">
              <ShieldCheck className="text-emerald-400 shrink-0" size={18} />
              Never share your OTP or UPI PIN.
            </li>

            <li className="flex items-start gap-3">
              <ShieldCheck className="text-emerald-400 shrink-0" size={18} />
              Avoid urgent and unexpected payment requests.
            </li>
          </ul>
        </div>

        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <Activity className="text-cyan-400" size={25} />
            <h2 className="font-semibold text-lg">
              Cyber Safety Reminder
            </h2>
          </div>

          <p className="text-sm text-slate-400 mt-5 leading-relaxed">
            Scammers may use fake websites, misleading messages
            and urgent payment requests. Always verify before
            taking action.
          </p>

          <div className="flex items-center gap-2 mt-5 text-cyan-400 text-sm">
            <LockKeyhole size={17} />
            Your safety matters.
          </div>
        </div>
      </div>
    </div>
  );
}

// MAIN APP
function App() {
  return (
    <div className="min-h-screen bg-[#080D18] text-white flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-5 pt-20 md:p-9">
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route
            path="/url-scanner"
            element={<URLScanner />}
          />

          <Route
            path="/payment-checker"
            element={<PaymentChecker />}
          />

          <Route path="/analyzer" element={<Analyzer />} />

          <Route
            path="/history"
            element={<ScanHistory />}
          />

          <Route
  path="/safety"
  element={<SafetyCenter />}
/>

          <Route path="*" element={<Dashboard />} />
        </Routes>

        <footer className="text-center text-xs text-slate-600 mt-10">
          ScamShield AI · Intelligent Cybersecurity Assistance
        </footer>
      </main>
    </div>
  );
}

export default App;

