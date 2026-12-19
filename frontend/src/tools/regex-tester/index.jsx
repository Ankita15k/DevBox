import { useState } from "react";
import { ToolRunner } from "../shared/ToolRunner.jsx";

export function RegexTesterTool() {
  const [pattern, setPattern] = useState(
    "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,}"
  );

  return (
    <ToolRunner
      defaultInput="hello@devbox.dev, admin@devbox.dev"
      primaryLabel="Test Regex"
      extraControls={
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
            Regex Pattern
          </label>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs sm:text-sm text-slate-800 focus:border-indigo-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      }
      onRun={(input) => {
        const re = new RegExp(pattern, "g");
        const matches = [...input.matchAll(re)].map((m) => m[0]);
        return matches.length > 0
          ? `Found ${matches.length} match(es):\n${matches.join("\n")}`
          : "No matches found.";
      }}
    />
  );
}

export const regexTesterTool = {
  id: "regex-tester",
  name: "Regex Tester",
  description: "Test regular expressions with live match highlighting.",
  category: "Text",
  tags: ["regex", "pattern", "match", "testing"],
  path: "/tools/regex-tester",
  icon: "search",
  component: RegexTesterTool,
  isPublic: true,
  status: "active",
  accentColor: "text-purple-600 bg-purple-50 dark:bg-purple-950/60 dark:text-purple-400",
};
