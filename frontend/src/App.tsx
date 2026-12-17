import PaymentChecker from "./pages/PaymentChecker";
import {
  ShieldCheck,
  LayoutDashboard,
  Link2,
  CreditCard,
  History,
  BookOpen,
  Bell,
  ArrowUpRight,
  ShieldAlert,
  ScanLine,
  ChevronRight,
  LockKeyhole,
  Activity,
} from "lucide-react";

import { Routes, Route, NavLink, useNavigate } from "react-router-dom";

import URLScanner from "./pages/URLScanner";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "URL Scanner", path: "/url-scanner", icon: Link2 },
    { name: "Payment Checker", path: "/payment-checker", icon: CreditCard },
    { name: "Scan History", path: "/history", icon: History },
    { name: "Safety Center", path: "/safety", icon: BookOpen },
  ];

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 bg-[#0B1220] p-6">

      <div className="flex items-center gap-3 mb-12">
        <div className="bg-cyan-400/10 p-2 rounded-xl">
          <ShieldCheck className="text-cyan-400" size={30} />
        </div>

        <div>
          <h1 className="text-xl font-bold">ScamShield</h1>
          <p className="text-xs text-slate-500">AI SECURITY PLATFORM</p>
        </div>
      </div>

      <p className="text-xs text-slate-500 font-semibold mb-4">
        MAIN MENU
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 p-3 rounded-xl text-sm transition ${
                isActive
                  ? "bg-cyan-400/10 text-cyan-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <item.icon size={19} />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border border-slate-800 rounded-xl p-4">
        <LockKeyhole className="text-cyan-400 mb-3" size={22} />
        <p className="font-semibold text-sm">Stay protected</p>
        <p className="text-xs text-slate-500 mt-2">
          Stay alert. Verify before you trust.
        </p>
      </div>
    </aside>
  );
}

function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      <header className="flex justify-between items-center mb-10">
        <div>
          <p className="text-sm text-slate-400">SCAMSHIELD / OVERVIEW</p>
          <h2 className="text-2xl md:text-3xl font-bold mt-2">
            Security Dashboard
          </h2>
        </div>

        <div className="flex gap-3 items-center">
          <button
            className="p-3 rounded-xl border border-slate-800 hover:bg-slate-800"
            aria-label="Notifications"
          >
            <Bell size={19} />
          </button>

          <div className="w-10 h-10 rounded-full bg-cyan-400/15 text-cyan-400 flex items-center justify-center font-bold">
            S
          </div>
        </div>
      </header>

      <section className="rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-[#10243B] to-[#101827] p-7 md:p-10 mb-8">
        <div className="max-w-2xl">
          <span className="text-cyan-400 text-xs font-semibold tracking-widest">
            AI-POWERED CYBER PROTECTION
          </span>

          <h3 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
            Think Before You Click.
            <span className="text-cyan-400"> Stay Protected.</span>
          </h3>

          <p className="text-slate-400 mt-4 leading-relaxed">
            Detect suspicious website links and payment requests
            with AI-powered cybersecurity assistance.
          </p>

          <button
            onClick={() => navigate("/url-scanner")}
            className="mt-7 bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-cyan-300 transition"
          >
            <ScanLine size={19} />
            Start Security Scan
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      <section className="mb-9">
        <div className="mb-5">
          <h3 className="text-xl font-bold">Security Tools</h3>
          <p className="text-sm text-slate-500 mt-1">
            Choose what you want to check.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <button
            onClick={() => navigate("/url-scanner")}
            className="text-left bg-[#101827] border border-slate-800 rounded-2xl p-6 hover:border-violet-400/50 transition"
          >
            <Link2 className="text-violet-400" size={28} />

            <h4 className="font-semibold text-xl mt-5">
              URL Fraud Detection
            </h4>

            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Analyze suspicious website links and identify
              potential phishing websites and fraudulent URLs.
            </p>

            <div className="flex justify-end mt-6">
              <ArrowUpRight className="text-violet-400" size={20} />
            </div>
          </button>

          <button
            onClick={() => navigate("/payment-checker")}
            className="text-left bg-[#101827] border border-slate-800 rounded-2xl p-6 hover:border-emerald-400/50 transition"
          >
            <CreditCard className="text-emerald-400" size={28} />

            <h4 className="font-semibold text-xl mt-5">
              Payment Fraud Detection
            </h4>

            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Check suspicious payment requests, advance fees,
              fake refunds and urgent payment demands.
            </p>

            <div className="flex justify-end mt-6">
              <ArrowUpRight className="text-emerald-400" size={20} />
            </div>
          </button>

        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 bg-[#101827] border border-slate-800 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-5">
            <Activity className="text-cyan-400" />
            <h3 className="font-bold text-lg">Your Security Checklist</h3>
          </div>

          <div className="space-y-4">
            {[
              "Verify website links before opening them.",
              "Check unexpected payment requests carefully.",
              "Never share OTPs, PINs or banking credentials.",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <ShieldCheck className="text-cyan-400" size={20} />
                <p className="text-sm text-slate-400">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6">
          <ShieldAlert className="text-amber-400" size={28} />
          <h3 className="font-bold mt-5">Cyber Safety Reminder</h3>
          <p className="text-sm text-slate-400 mt-3 leading-relaxed">
            Never share OTPs, passwords, UPI PINs or banking
            credentials with unknown people.
          </p>

          <div className="border-t border-slate-800 mt-6 pt-5">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={16} className="text-cyan-400" />
              Stay informed. Stay secure.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="max-w-4xl">
      <p className="text-cyan-400 text-xs font-semibold tracking-widest">
        SCAMSHIELD / SECURITY
      </p>
      <h1 className="text-3xl font-bold mt-3">{title}</h1>
      <p className="text-slate-400 mt-3">
        This feature is currently under development.
      </p>

      <div className="mt-8 bg-[#101827] border border-slate-800 rounded-2xl p-8">
        <ShieldAlert className="text-cyan-400" size={30} />
        <h2 className="text-xl font-semibold mt-4">
          Coming Soon
        </h2>
        <p className="text-sm text-slate-400 mt-2">
          We are working on this feature.
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#080D18] text-white flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-5 md:p-9">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/url-scanner" element={<URLScanner />} />
          <Route
  path="/payment-checker"
  element={<PaymentChecker />}
/>
          <Route
            path="/payment-checker"
            element={<PlaceholderPage title="Payment Fraud Checker" />}
          />
          <Route
            path="/history"
            element={<PlaceholderPage title="Scan History" />}
          />
          <Route
            path="/safety"
            element={<PlaceholderPage title="Safety Center" />}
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
