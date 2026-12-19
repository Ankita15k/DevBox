import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { PageHeader } from "../components/PageHeader.jsx";
import { TOOL_REGISTRY } from "../tools/registry.js";

export function ToolsExplorerPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(TOOL_REGISTRY.map((t) => t.category))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOL_REGISTRY.filter((tool) => {
      const matchesCat =
        selectedCategory === "All" || tool.category === selectedCategory;
      const matchesQ =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [query, selectedCategory]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        title="Tools Explorer"
        description={`Browse all ${TOOL_REGISTRY.length} tools across 15 categories. Ready tools open directly; upcoming tools are marked Coming Soon.`}
      />

      <div className="mb-6 flex flex-col gap-4">
        <div className="relative max-w-md w-full">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter all tools by name, category, or tag..."
            className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 focus:border-indigo-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === category
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) =>
          tool.isImplemented ? (
            <Link
              key={tool.id}
              to={tool.path}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {tool.category}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    Ready
                  </span>
                </div>
                <h2 className="mt-2.5 text-lg font-bold text-slate-900 dark:text-white">
                  {tool.name}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {tool.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {tool.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </Link>
          ) : (
            <div
              key={tool.id}
              aria-disabled="true"
              title="Coming soon — not ready to use yet"
              className="flex cursor-not-allowed select-none flex-col justify-between rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 p-5 opacity-75 dark:border-slate-800 dark:bg-slate-900/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                    {tool.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {!tool.isPublic && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                        Auth
                      </span>
                    )}
                    <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      Coming Soon
                    </span>
                  </div>
                </div>
                <h2 className="mt-2.5 text-lg font-bold text-slate-600 dark:text-slate-300">
                  {tool.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {tool.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {tool.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-200/70 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
