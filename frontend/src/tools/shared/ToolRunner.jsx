import { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Shared layout wrapper for standalone DevBox tool components.
 */
export function ToolRunner({
  defaultInput = "",
  showInput = true,
  primaryLabel = "Run Tool",
  secondaryLabel = "",
  onRun,
  extraControls = null,
}) {
  const [input, setInput] = useState(defaultInput);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleRun = async (mode = "primary") => {
    setError("");
    try {
      const result = await onRun(input, mode);
      setOutput(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to run tool");
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      {extraControls}

      {showInput && (
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
            Input
          </label>
          <textarea
            rows={5}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs sm:text-sm text-slate-800 focus:border-indigo-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => void handleRun("primary")}
          className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:from-indigo-500 hover:to-violet-500"
        >
          {primaryLabel}
        </button>

        {secondaryLabel && (
          <button
            type="button"
            onClick={() => void handleRun("secondary")}
            className="rounded-full border border-slate-200 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {secondaryLabel}
          </button>
        )}
      </div>

      {error && (
        <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
          {error}
        </p>
      )}

      {output && (
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
              Output
            </span>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="max-h-64 overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-3.5 font-mono text-xs sm:text-sm text-emerald-300 dark:border-slate-800">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
