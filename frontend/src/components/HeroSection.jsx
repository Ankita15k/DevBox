import { ArrowRight, CheckCircle2, Play, Zap } from "lucide-react";

const AVATAR_COLORS = [
  "bg-indigo-500 text-white",
  "bg-violet-500 text-white",
  "bg-sky-500 text-white",
  "bg-emerald-500 text-white",
  "bg-amber-500 text-white",
];

const AVATAR_INITIALS = ["AK", "RS", "MJ", "DL", "NP"];

export function HeroSection({ onExploreTools, onQuickOpenTool }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-white to-slate-50 pt-10 pb-14 dark:from-indigo-950/20 dark:via-slate-950 dark:to-slate-950 sm:pt-14 sm:pb-16"
    >
      {/* Subtle decorative radial blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-900/20" />
      <div className="pointer-events-none absolute top-10 right-0 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl dark:bg-violet-900/20" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-xs dark:border-indigo-900/60 dark:bg-slate-900 dark:text-indigo-300">
            <Zap className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            Developer Productivity Suite
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] dark:text-white">
            Supercharge
            <br />
            Your Development
            <br />
            <span className="bg-gradient-to-r from-blue-500 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Workflow
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            A modern platform with powerful developer tools, code snippets, and a
            thriving community. Build smarter, not harder!
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreTools}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg"
            >
              Explore Tools
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onQuickOpenTool("json-formatter")}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
              </span>
              Watch Demo
            </button>
          </div>

          {/* Developer Social Proof */}
          <div className="mt-8 flex items-center gap-3.5">
            <div className="flex -space-x-2.5">
              {AVATAR_INITIALS.map((initials, index) => (
                <span
                  key={initials}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold ring-2 ring-white dark:ring-slate-950 ${AVATAR_COLORS[index]}`}
                >
                  {initials}
                </span>
              ))}
            </div>
            <p className="text-sm leading-snug text-slate-600 dark:text-slate-400">
              Join <span className="font-bold text-slate-900 dark:text-white">100K+ developers</span>
              <br />
              who love DevBox
            </p>
          </div>
        </div>

        {/* Right Column – Interactive Workstation Visual */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-lg rounded-3xl border border-slate-200/80 bg-gradient-to-br from-indigo-100/70 via-white to-violet-100/70 p-5 shadow-xl shadow-indigo-950/5 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40">
            {/* Mock Laptop Screen */}
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[11px] font-medium text-slate-400">
                  devbox-workspace.js
                </span>
                <span className="text-[11px] text-indigo-400">JavaScript</span>
              </div>

              <pre className="p-4 text-xs leading-6 text-slate-300 font-mono overflow-x-auto">
                <code>
                  <span className="text-violet-400">export const</span>{" "}
                  <span className="text-sky-400">jsonFormatter</span> = {"{"}
                  {"\n"}  id: <span className="text-emerald-400">"json-formatter"</span>,
                  {"\n"}  name: <span className="text-emerald-400">"JSON Formatter"</span>,
                  {"\n"}  category: <span className="text-emerald-400">"Formatting"</span>,
                  {"\n"}  isPublic: <span className="text-amber-400">true</span>
                  {"\n"}{"}"};
                </code>
              </pre>
            </div>

            {/* Laptop Base */}
            <div className="mx-auto mt-2 h-3 w-11/12 rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 dark:from-slate-700 dark:to-slate-800" />

            {/* Floating Exact Logo Badge (Left) */}
            <div className="absolute -left-4 top-10 flex h-12 w-18 items-center justify-center overflow-hidden rounded-2xl bg-slate-950 p-2 shadow-xl ring-2 ring-white dark:bg-slate-900 dark:ring-slate-800">
              <img
                src="/logo.png"
                alt="DevBox Mark"
                className="h-full w-full object-contain"
              />
            </div>

            {/* Floating Lightning Badge (Top Right) */}
            <div className="absolute -top-3 right-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-500/30">
              <Zap className="h-6 w-6 fill-current" />
            </div>

            {/* Floating Checklist Card (Right) */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-right-4 sm:bottom-6 rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-xl backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
              <ul className="space-y-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                {[
                  { label: "Format JSON", id: "json-formatter" },
                  { label: "Test Regex", id: "regex-tester" },
                  { label: "Decode JWT", id: "jwt-decoder" },
                  { label: "& More...", id: "uuid-generator" },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onQuickOpenTool(item.id)}
                      className="flex items-center gap-2 text-left transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
