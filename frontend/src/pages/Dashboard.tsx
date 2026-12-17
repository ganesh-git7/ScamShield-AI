import {
  ShieldCheck,
  LayoutDashboard,
  ScanSearch,
  Link2,
  History,
  BookOpen,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  ShieldAlert,
  Shield,
  Activity,
  ScanLine,
  ChevronRight,
  LockKeyhole,
} from "lucide-react";

function Dashboard() {
  return (
    <div className="min-h-screen bg-[#080D18] text-white flex">
      {/* Sidebar */}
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
          {[
            { icon: LayoutDashboard, name: "Dashboard", active: true },
            { icon: ScanSearch, name: "Message Analyzer" },
            { icon: Link2, name: "URL Scanner" },
            { icon: History, name: "Scan History" },
            { icon: BookOpen, name: "Safety Center" },
          ].map((item) => (
            <button
              key={item.name}
              className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm transition ${
                item.active
                  ? "bg-cyan-400/10 text-cyan-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <item.icon size={19} />
              {item.name}
            </button>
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

      {/* Main content */}
      <main className="flex-1 min-w-0 p-5 md:p-9">
        {/* Navbar */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <p className="text-sm text-slate-400">SCAMSHIELD / OVERVIEW</p>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">
              Security Dashboard
            </h2>
          </div>

          <div className="flex gap-3 items-center">
            <button className="p-3 rounded-xl border border-slate-800 hover:bg-slate-800">
              <Bell size={19} />
            </button>
            <div className="w-10 h-10 rounded-full bg-cyan-400/15 text-cyan-400 flex items-center justify-center font-bold">
              S
            </div>
          </div>
        </header>

        {/* Welcome */}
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
              Analyze suspicious messages and links with AI-powered
              cybersecurity assistance.
            </p>
            <button className="mt-7 bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-cyan-300 transition">
              <ScanLine size={19} />
              Start Security Scan
              <ChevronRight size={18} />
            </button>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-9">
          {[
            {
              title: "Message Analyzer",
              description: "Check suspicious SMS and messages",
              icon: ScanSearch,
              color: "text-cyan-400",
            },
            {
              title: "URL Security Scanner",
              description: "Inspect suspicious website links",
              icon: Link2,
              color: "text-violet-400",
            },
            {
              title: "AI Safety Assistant",
              description: "Understand scam warning signs",
              icon: Shield,
              color: "text-emerald-400",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-[#101827] border border-slate-800 rounded-2xl p-6 hover:border-cyan-400/40 transition"
            >
              <item.icon className={item.color} size={27} />
              <h4 className="font-semibold mt-5">{item.title}</h4>
              <p className="text-sm text-slate-500 mt-2">
                {item.description}
              </p>
              <div className="flex justify-end mt-4">
                <ArrowUpRight className="text-slate-500" size={19} />
              </div>
            </div>
          ))}
        </section>

        {/* Analysis area */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2 bg-[#101827] border border-slate-800 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-5">
              <Activity className="text-cyan-400" />
              <h3 className="font-bold text-lg">Quick Message Analysis</h3>
            </div>

            <textarea
              placeholder="Paste a suspicious SMS, WhatsApp message or job offer here..."
              className="w-full h-36 bg-[#080D18] border border-slate-700 rounded-xl p-4 text-sm resize-none outline-none focus:border-cyan-400 placeholder:text-slate-600"
            />

            <button
              disabled
              className="mt-4 bg-slate-700 text-slate-400 px-6 py-3 rounded-xl font-semibold cursor-not-allowed"
              title="Backend API integration pending"
            >
              Analyze Message (Coming soon)
            </button>
            <p className="text-xs text-slate-500 mt-3">
              Analysis will be available after backend API integration.
            </p>
          </div>

          <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6">
            <ShieldAlert className="text-amber-400" size={28} />
            <h3 className="font-bold mt-5">Cyber Safety Reminder</h3>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              Never share OTPs, passwords or banking credentials with
              unknown people.
            </p>
            <div className="border-t border-slate-800 mt-6 pt-5">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck size={16} className="text-cyan-400" />
                Stay informed. Stay secure.
              </div>
            </div>
          </div>
        </section>

        <footer className="text-center text-xs text-slate-600 mt-10">
          ScamShield AI · Intelligent Cybersecurity Assistance
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;