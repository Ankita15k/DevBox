import { Code2 } from "lucide-react";

/**
 * Standard page header that surfaces mapped SRS Functional Requirements (FRs)
 * and predefined API endpoints for contributor clarity.
 */
export function PageHeader({ title, description, frs = [], apis = [] }) {
  return (
    <div className="mb-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h1>
      <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400">
        {description}
      </p>

      {(frs.length > 0 || apis.length > 0) && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 text-xs dark:border-slate-800">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-300">
            <Code2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            Unbuilt SRS Scope:
          </span>
          {frs.map((fr) => (
            <span
              key={fr}
              className="rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300"
            >
              {fr}
            </span>
          ))}
          {apis.map((api) => (
            <code
              key={api}
              className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {api}
            </code>
          ))}
        </div>
      )}
    </div>
  );
}
