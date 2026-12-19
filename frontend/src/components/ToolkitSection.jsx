import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Braces,
  Droplet,
  FileCode2,
  Fingerprint,
  Hash,
  Layers,
  Link2,
  Palette,
  Search,
  Shield,
  Wrench,
} from "lucide-react";

function renderToolIcon(icon) {
  switch (icon) {
    case "braces":
      return <Braces className="h-5 w-5" />;
    case "search":
      return <Search className="h-5 w-5" />;
    case "shield":
      return <Shield className="h-5 w-5" />;
    case "markdown":
      return <FileCode2 className="h-5 w-5" />;
    case "palette":
      return <Palette className="h-5 w-5" />;
    case "layers":
      return <Layers className="h-5 w-5" />;
    case "fingerprint":
      return <Fingerprint className="h-5 w-5" />;
    case "droplet":
      return <Droplet className="h-5 w-5" />;
    case "link":
      return <Link2 className="h-5 w-5" />;
    case "hash":
      return <Hash className="h-5 w-5" />;
    default:
      return <Wrench className="h-5 w-5" />;
  }
}

export function ToolkitSection({
  tools,
  searchQuery,
  onClearSearch,
  onSelectTool,
}) {
  const [showAllCatalog, setShowAllCatalog] = useState(false);

  const readyTools = useMemo(
    () => tools.filter((t) => t.isImplemented),
    [tools]
  );

  const visibleTools = showAllCatalog || searchQuery.trim() ? tools : readyTools;

  return (
    <section id="tools" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left Intro */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
            <Wrench className="h-3.5 w-3.5" />
            Powerful Tools
          </div>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            A Complete Toolkit for Developers
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
            From formatting to debugging, explore {readyTools.length} ready-to-use
            utilities and {tools.length - readyTools.length}+ upcoming tools from
            our implementation roadmap.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllCatalog((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:from-indigo-500 hover:to-violet-500"
            >
              {showAllCatalog ? "Show Ready Tools Only" : `View All ${tools.length} Tools`}
              <ArrowRight className="h-4 w-4" />
            </button>

            <Link
              to="/tools"
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Explorer
            </Link>
          </div>
        </div>

        {/* Right Tool Grid */}
        <div className="lg:col-span-8">
          {visibleTools.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                No tools matched "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={onClearSearch}
                className="mt-3 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Reset search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
              {visibleTools.map((tool) =>
                tool.isImplemented ? (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => onSelectTool(tool)}
                    className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4 text-center shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
                  >
                    <span
                      className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${tool.accentColor}`}
                    >
                      {renderToolIcon(tool.icon)}
                    </span>
                    <span className="text-sm font-semibold leading-snug text-slate-800 dark:text-slate-100">
                      {tool.name}
                    </span>
                  </button>
                ) : (
                  <div
                    key={tool.id}
                    aria-disabled="true"
                    title="Coming soon — not ready to use yet"
                    className="flex cursor-not-allowed select-none flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-4 text-center opacity-70 dark:border-slate-800 dark:bg-slate-900/40"
                  >
                    <span
                      className={`mb-2.5 inline-flex h-10 w-10 items-center justify-center rounded-xl ${tool.accentColor}`}
                    >
                      {renderToolIcon(tool.icon)}
                    </span>
                    <span className="text-xs sm:text-sm font-medium leading-snug text-slate-500 dark:text-slate-400">
                      {tool.name}
                    </span>
                    <span className="mt-1.5 rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      Coming Soon
                    </span>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
