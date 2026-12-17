
import { useState } from "react";
import {
  Link2,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Search,
  Info,
} from "lucide-react";

function URLScanner() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleScan = () => {
    setError("");
    setMessage("");

    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      setError("Please enter a website URL.");
      return;
    }

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(trimmedUrl);
    } catch {
      setError("Please enter a valid URL, including https:// or http://.");
      return;
    }

    if (
      !["http:", "https:"].includes(parsedUrl.protocol) ||
      !parsedUrl.hostname.includes(".") ||
      parsedUrl.hostname.startsWith(".") ||
      parsedUrl.hostname.endsWith(".")
    ) {
      setError("Please enter a valid website URL.");
      return;
    }

    setLoading(true);

    // Temporary UI demonstration.
    // Replace this with the backend API call later.
    window.setTimeout(() => {
      setLoading(false);
      setMessage(
        "URL validation completed. AI fraud analysis will be available after backend integration."
      );
    }, 1000);
  };

  return (
    <div className="max-w-4xl">

      <p className="text-cyan-400 text-xs font-semibold tracking-widest">
        SCAMSHIELD / URL SECURITY
      </p>

      <h1 className="text-3xl font-bold mt-3">
        URL Scanner
      </h1>

      <p className="text-slate-400 mt-2">
        Inspect suspicious website links before trusting them.
      </p>

      {/* Scanner Card */}
      <div className="bg-[#101827] border border-slate-800 rounded-2xl p-6 md:p-8 mt-8">

        <div className="bg-violet-400/10 w-fit p-3 rounded-xl">
          <Link2 className="text-violet-400" size={30} />
        </div>

        <h2 className="text-xl font-semibold mt-5">
          Website Link Analysis
        </h2>

        <p className="text-sm text-slate-400 mt-2">
          Paste the website address you want to inspect.
        </p>

        <label
          htmlFor="website-url"
          className="block text-sm font-medium text-slate-300 mt-6"
        >
          Website URL
        </label>

        <input
          id="website-url"
          type="url"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            setError("");
            setMessage("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) {
              handleScan();
            }
          }}
          placeholder="https://example.com"
          className="w-full mt-2 bg-[#080D18] border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-cyan-400 placeholder:text-slate-600"
        />

        {/* Validation Error */}
        {error && (
          <div className="flex items-center gap-2 mt-4 text-red-400 text-sm">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Scan Button */}
        <button
          onClick={handleScan}
          disabled={loading}
          className="mt-5 px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-semibold flex items-center gap-2 hover:bg-cyan-300 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 size={19} className="animate-spin" />
              Validating URL...
            </>
          ) : (
            <>
              <Search size={19} />
              Scan Website
            </>
          )}
        </button>

        {/* Temporary Result */}
        {message && (
          <div className="mt-6 border border-cyan-400/20 bg-cyan-400/5 rounded-xl p-4">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold">
              <Info size={19} />
              Validation Complete
            </div>

            <p className="text-sm text-slate-300 mt-3">
              {message}
            </p>
          </div>
        )}

      </div>

      {/* Safety Information */}
      <div className="mt-6 bg-[#101827] border border-slate-800 rounded-2xl p-6">

        <div className="flex items-center gap-3">
          <ShieldCheck className="text-emerald-400" size={25} />

          <h3 className="font-semibold">
            Stay Safe Online
          </h3>
        </div>

        <ul className="text-sm text-slate-400 mt-4 space-y-3">
          <li>• Avoid clicking unknown website links.</li>
          <li>• Check website addresses carefully.</li>
          <li>• Never enter passwords or banking details on suspicious websites.</li>
        </ul>

      </div>

      <p className="text-xs text-slate-500 mt-5">
        URL format validation is not a fraud detection result.
        No automated scan can guarantee that a website is safe.
      </p>

    </div>
  );
}

export default URLScanner;
