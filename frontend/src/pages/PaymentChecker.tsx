
import { useState } from "react";
import {
  CreditCard,
  AlertCircle,
  Loader2,
  Search,
  ShieldCheck,
  Info,
  IndianRupee,
  LockKeyhole,
} from "lucide-react";

function PaymentChecker() {
  const [paymentDetails, setPaymentDetails] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleAnalyze = () => {
    setError("");
    setMessage("");

    const details = paymentDetails.trim();

    if (!details) {
      setError("Please enter the payment request details.");
      return;
    }

    if (details.length < 10) {
      setError("Please enter more details to analyze the payment request.");
      return;
    }

    setLoading(true);

    // Temporary UI demonstration.
    // Backend API integration will be added later.
    window.setTimeout(() => {
      setLoading(false);
      setMessage(
        "Input validation completed. AI payment fraud analysis will be available after backend integration."
      );
    }, 1000);
  };

  return (
    <div className="max-w-4xl">

      <p className="text-cyan-400 text-xs font-semibold tracking-widest">
        SCAMSHIELD / PAYMENT SECURITY
      </p>

      <h1 className="text-3xl font-bold mt-3">
        Payment Fraud Checker
      </h1>

      <p className="text-slate-400 mt-2">
        Check suspicious payment requests before making a transaction.
      </p>

      {/* Payment Analysis Card */}
      <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6 md:p-8 mt-8">

        <div className="bg-emerald-400/10 w-fit p-3 rounded-xl">
          <CreditCard className="text-emerald-400" size={30} />
        </div>

        <h2 className="text-xl font-semibold mt-5">
          Payment Request Analysis
        </h2>

        <p className="text-sm text-slate-400 mt-2">
          Paste the suspicious payment message or describe the
          payment request you received.
        </p>

        <label
          htmlFor="payment-details"
          className="block text-sm font-medium text-slate-300 mt-6"
        >
          Payment Request Details
        </label>

        <textarea
          id="payment-details"
          value={paymentDetails}
          onChange={(e) => {
            setPaymentDetails(e.target.value);
            setError("");
            setMessage("");
          }}
          placeholder="Example: Someone is asking me to pay an advance fee to receive a prize..."
          rows={6}
          className="w-full mt-2 bg-[#080D18] border border-slate-700 rounded-xl p-4 text-white text-sm resize-none outline-none focus:border-emerald-400 placeholder:text-slate-600"
        />

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 mt-4 text-red-400 text-sm">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Analyze Button */}
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="mt-5 px-6 py-3 rounded-xl bg-emerald-400 text-slate-950 font-semibold flex items-center gap-2 hover:bg-emerald-300 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 size={19} className="animate-spin" />
              Analyzing Request...
            </>
          ) : (
            <>
              <Search size={19} />
              Analyze Payment
            </>
          )}
        </button>

        {/* Temporary Result */}
        {message && (
          <div className="mt-6 border border-emerald-400/20 bg-emerald-400/5 rounded-xl p-4">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <Info size={19} />
              Input Validation Complete
            </div>

            <p className="text-sm text-slate-300 mt-3">
              {message}
            </p>
          </div>
        )}

      </div>

      {/* Common Warning Signs */}
      <div className="mt-6 bg-[#101827] border border-slate-800 rounded-2xl p-6">

        <div className="flex items-center gap-3">
          <ShieldCheck className="text-emerald-400" size={25} />
          <h3 className="font-semibold">
            Common Payment Scam Warning Signs
          </h3>
        </div>

        <ul className="text-sm text-slate-400 mt-4 space-y-3">
          <li>• Unexpected advance-fee requests.</li>
          <li>• Urgent demands to transfer money.</li>
          <li>• Fake refund or prize payment requests.</li>
          <li>• Requests for OTPs, UPI PINs or passwords.</li>
        </ul>

      </div>

      {/* Security Notice */}
      <div className="mt-6 flex gap-3 items-start bg-amber-400/5 border border-amber-400/20 rounded-xl p-4">

        <LockKeyhole className="text-amber-400 shrink-0" size={21} />

        <p className="text-xs text-slate-400 leading-relaxed">
          Never enter actual OTPs, UPI PINs, passwords, card
          security codes or bank credentials here. This tool
          checks suspicious requests, not your banking account.
        </p>

      </div>

      <p className="text-xs text-slate-500 mt-5">
        Input validation is not a fraud detection result.
        No automated analysis can guarantee that a payment request is safe.
      </p>

    </div>
  );
}

export default PaymentChecker;
