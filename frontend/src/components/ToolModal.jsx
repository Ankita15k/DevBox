import { useState } from "react";
import { Check, Copy, X } from "lucide-react";

const DEFAULT_INPUTS = {
  "json-formatter": '{"name":"DevBox","modular":true,"tools":["json","regex","jwt"]}',
  "regex-tester": "hello@devbox.dev, admin@devbox.dev",
  "jwt-decoder":
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkRldkJveCBVc2VyIiwicm9sZSI6ImNvbnRyaWJ1dG9yIn0.signature",
  "markdown-previewer": "# DevBox\n\n- Fast\n- Modular\n- **Open Source**",
  "base64-encoder": "Supercharge your development workflow!",
  "url-parser": "https://devbox.dev/tools/url-parser?theme=dark&tab=query",
  "hash-generator": "DevBox",
};

export function ToolModal({ tool, onClose }) {
  const [input, setInput] = useState(() =>
    tool ? (DEFAULT_INPUTS[tool.id] ?? "") : ""
  );
  const [regexPattern, setRegexPattern] = useState(
    "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,}"
  );
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  if (!tool) return null;

  const copyText = async (value) => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const runTool = async (mode = "primary") => {
    setError("");
    try {
      switch (tool.id) {
        case "json-formatter": {
          const parsed = JSON.parse(input);
          setOutput(
            mode === "secondary"
              ? JSON.stringify(parsed)
              : JSON.stringify(parsed, null, 2)
          );
          break;
        }
        case "regex-tester": {
          const re = new RegExp(regexPattern, "g");
          const matches = [...input.matchAll(re)].map((m) => m[0]);
          setOutput(
            matches.length > 0
              ? `Found ${matches.length} match(es):\n${matches.join("\n")}`
              : "No matches found."
          );
          break;
        }
        case "jwt-decoder": {
          const parts = input.trim().split(".");
          if (parts.length < 2) throw new Error("Invalid JWT format");
          const decodePart = (str) =>
            JSON.parse(atob(str.replace(/-/g, "+").replace(/_/g, "/")));
          setOutput(
            JSON.stringify(
              { header: decodePart(parts[0]), payload: decodePart(parts[1]) },
              null,
              2
            )
          );
          break;
        }
        case "base64-encoder": {
          setOutput(mode === "secondary" ? atob(input) : btoa(input));
          break;
        }
        case "uuid-generator": {
          const list = Array.from({ length: 5 }, () => crypto.randomUUID());
          setOutput(list.join("\n"));
          break;
        }
        case "url-parser": {
          const u = new URL(input);
          setOutput(
            JSON.stringify(
              {
                protocol: u.protocol,
                host: u.host,
                pathname: u.pathname,
                searchParams: Object.fromEntries(u.searchParams.entries()),
              },
              null,
              2
            )
          );
          break;
        }
        case "hash-generator": {
          const data = new TextEncoder().encode(input);
          const digest = await crypto.subtle.digest("SHA-256", data);
          const hex = Array.from(new Uint8Array(digest))
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("");
          setOutput(`SHA-256:\n${hex}`);
          break;
        }
        case "color-palette-generator": {
          const palette = Array.from({ length: 5 }, () =>
            `#${Math.floor(Math.random() * 0xffffff)
              .toString(16)
              .padStart(6, "0")}`
          );
          setOutput(palette.join("\n"));
          break;
        }
        case "css-shadow-generator": {
          setOutput("box-shadow: 0 12px 32px -8px rgba(79, 70, 229, 0.28);");
          break;
        }
        case "markdown-previewer": {
          setOutput(
            input
              .replace(/^# (.*)$/gm, "<h1>$1</h1>")
              .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
              .replace(/^- (.*)$/gm, "<li>$1</li>")
          );
          break;
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to run tool");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={tool.name}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {tool.category}
            </span>
            <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {tool.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {tool.description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close tool"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {tool.id === "regex-tester" && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Regex Pattern
              </label>
              <input
                type="text"
                value={regexPattern}
                onChange={(e) => setRegexPattern(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800 focus:border-indigo-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          )}

          {tool.id !== "uuid-generator" &&
            tool.id !== "color-palette-generator" &&
            tool.id !== "css-shadow-generator" && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Input
                </label>
                <textarea
                  rows={4}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-800 focus:border-indigo-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void runTool("primary")}
              className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-xs font-semibold text-white shadow-sm hover:from-indigo-500 hover:to-violet-500"
            >
              {tool.id === "json-formatter"
                ? "Format JSON"
                : tool.id === "base64-encoder"
                  ? "Encode Base64"
                  : tool.id === "uuid-generator"
                    ? "Generate 5 UUIDs"
                    : "Run Tool"}
            </button>

            {(tool.id === "json-formatter" || tool.id === "base64-encoder") && (
              <button
                type="button"
                onClick={() => void runTool("secondary")}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {tool.id === "json-formatter" ? "Minify JSON" : "Decode Base64"}
              </button>
            )}
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              {error}
            </p>
          )}

          {output && (
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Output
                </span>
                <button
                  type="button"
                  onClick={() => void copyText(output)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="max-h-48 overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-3 font-mono text-xs text-emerald-300 dark:border-slate-800">
                {output}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
