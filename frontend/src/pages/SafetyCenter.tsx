
import {
  ShieldCheck,
  Link2,
  CreditCard,
  LockKeyhole,
  AlertTriangle,
  Smartphone,
  Eye,
  KeyRound,
  CheckCircle2,
  Info,
} from "lucide-react";

function SafetyCenter() {
  return (
    <div className="max-w-6xl">
      <p className="text-cyan-400 text-xs font-semibold tracking-widest">
        SCAMSHIELD / CYBER AWARENESS
      </p>

      <h1 className="text-3xl font-bold mt-3">
        Safety Center
      </h1>

      <p className="text-slate-400 mt-2">
        Learn how to identify online scams and protect your digital identity.
      </p>

      {/* INTRO */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/5 border border-cyan-400/20 rounded-2xl p-6 mt-8">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-cyan-400" size={32} />
          <h2 className="text-xl font-semibold">
            Stay Alert. Stay Protected.
          </h2>
        </div>
        <p className="text-sm text-slate-300 mt-3 leading-relaxed">
          Online scams can target anyone. Always verify links,
          payment requests and unexpected messages before taking action.
        </p>
      </div>

      {/* SAFETY TIPS */}
      <h2 className="text-xl font-semibold mt-10">
        Essential Safety Tips
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6">
          <Link2 className="text-violet-400" size={27} />
          <h3 className="font-semibold text-lg mt-4">
            URL Safety
          </h3>
          <ul className="text-sm text-slate-400 mt-3 space-y-3">
            <li>• Check website spelling carefully.</li>
            <li>• Avoid unexpected links from unknown senders.</li>
            <li>• Verify the official website address independently.</li>
            <li>• Do not enter personal details on suspicious websites.</li>
          </ul>
        </div>

        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6">
          <CreditCard className="text-emerald-400" size={27} />
          <h3 className="font-semibold text-lg mt-4">
            Payment Safety
          </h3>
          <ul className="text-sm text-slate-400 mt-3 space-y-3">
            <li>• Verify the receiver before making payments.</li>
            <li>• Be careful with urgent payment demands.</li>
            <li>• Never share your UPI PIN or OTP.</li>
            <li>• Be cautious of unexpected prize or refund requests.</li>
          </ul>
        </div>

        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6">
          <LockKeyhole className="text-cyan-400" size={27} />
          <h3 className="font-semibold text-lg mt-4">
            Account Protection
          </h3>
          <ul className="text-sm text-slate-400 mt-3 space-y-3">
            <li>• Use strong and unique passwords.</li>
            <li>• Enable two-factor authentication.</li>
            <li>• Never share account verification codes.</li>
            <li>• Review account activity regularly.</li>
          </ul>
        </div>

        <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6">
          <Smartphone className="text-amber-400" size={27} />
          <h3 className="font-semibold text-lg mt-4">
            Device Protection
          </h3>
          <ul className="text-sm text-slate-400 mt-3 space-y-3">
            <li>• Keep your device and apps updated.</li>
            <li>• Install apps from trusted sources.</li>
            <li>• Review app permissions.</li>
            <li>• Avoid unknown downloads and attachments.</li>
          </ul>
        </div>
      </div>

      {/* WARNING SIGNS */}
      <h2 className="text-xl font-semibold mt-10">
        Common Scam Warning Signs
      </h2>

      <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6 mt-5">
        <div className="space-y-5">
          {[
            "Messages creating fear or urgency.",
            "Requests for OTPs, passwords or UPI PINs.",
            "Unexpected prize, lottery or refund claims.",
            "Unknown links asking for personal information.",
            "Requests to install unfamiliar applications.",
            "Payment requests from unverified people.",
          ].map((tip, index) => (
            <div key={index} className="flex items-start gap-3">
              <AlertTriangle
                className="text-amber-400 shrink-0"
                size={19}
              />
              <p className="text-sm text-slate-300">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* WHAT TO DO */}
      <h2 className="text-xl font-semibold mt-10">
        What To Do If You Suspect a Scam
      </h2>

      <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6 mt-5">
        <div className="space-y-5">
          <div className="flex gap-3">
            <Eye className="text-cyan-400 shrink-0" size={21} />
            <div>
              <h3 className="font-medium">1. Stop and Verify</h3>
              <p className="text-sm text-slate-400 mt-1">
                Do not click suspicious links or respond to unexpected requests.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <KeyRound className="text-violet-400 shrink-0" size={21} />
            <div>
              <h3 className="font-medium">2. Protect Your Accounts</h3>
              <p className="text-sm text-slate-400 mt-1">
                If you shared credentials, contact your bank or service provider
                through official channels and secure your account.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0" size={21} />
            <div>
              <h3 className="font-medium">3. Report the Incident</h3>
              <p className="text-sm text-slate-400 mt-1">
                In India, report cyber financial fraud promptly through
                helpline 1930 or the official cybercrime portal.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* DISCLAIMER */}
      <div className="flex items-start gap-3 mt-6 bg-amber-400/5 border border-amber-400/20 rounded-xl p-4">
        <Info className="text-amber-400 shrink-0" size={20} />
        <p className="text-xs text-slate-400 leading-relaxed">
          Security tips are for awareness and prevention. ScamShield
          automated checks cannot guarantee that a website or payment
          request is safe.
        </p>
      </div>
    </div>
  );
}

export default SafetyCenter;
