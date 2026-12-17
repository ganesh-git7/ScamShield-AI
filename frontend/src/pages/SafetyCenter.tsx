
import { ShieldCheck, Lock, AlertTriangle } from "lucide-react";

function SafetyCenter() {
  const tips = [
    {
      icon: Lock,
      title: "Protect your OTP",
      text: "Never share OTPs or banking credentials with unknown people.",
    },
    {
      icon: AlertTriangle,
      title: "Avoid suspicious links",
      text: "Verify website addresses before entering personal information.",
    },
    {
      icon: ShieldCheck,
      title: "Verify job offers",
      text: "Check the employer through official channels before making payments.",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Cyber Safety Center</h1>
      <p className="text-slate-400 mt-2">
        Learn how to recognize and prevent online scams.
      </p>

      <div className="grid gap-5 mt-8 md:grid-cols-2">
        {tips.map((tip) => {
          const Icon = tip.icon;

          return (
            <div key={tip.title} className="bg-[#101827] border border-slate-800 rounded-2xl p-6">
              <Icon className="text-cyan-400" size={28} />
              <h2 className="font-semibold mt-4">{tip.title}</h2>
              <p className="text-sm text-slate-400 mt-2">{tip.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SafetyCenter;
