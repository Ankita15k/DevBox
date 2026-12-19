import { ExternalLink, X } from "lucide-react";
import { Link } from "react-router-dom";

export function ToolModal({ tool, onClose }) {
  if (!tool) return null;

  const ToolComponent = tool.component;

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
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {tool.description}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={tool.path}
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Full Page
              <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close tool"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-4">
          <ToolComponent />
        </div>
      </div>
    </div>
  );
}
