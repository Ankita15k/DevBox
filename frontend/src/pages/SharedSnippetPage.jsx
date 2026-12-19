import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../components/PageHeader.jsx";
import { snippetsApi } from "../services/api.js";

export function SharedSnippetPage() {
  const { token } = useParams();

  const snippetQuery = useQuery({
    queryKey: ["shared-snippet", token],
    queryFn: () => snippetsApi.getShared(token),
    enabled: Boolean(token),
  });

  const snippet = snippetQuery.data?.snippet;

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        title={snippet ? snippet.title : "Public Snippet Viewer"}
        description={
          snippet
            ? `Language: ${snippet.language}`
            : "View a publicly shared DevBox code snippet."
        }
      />

      {snippetQuery.isLoading && (
        <p className="text-sm text-slate-500">Loading shared snippet...</p>
      )}

      {snippetQuery.isError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
          This shared snippet could not be found or sharing has been revoked.
        </div>
      )}

      {snippet && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          {snippet.description && (
            <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
              {snippet.description}
            </p>
          )}
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs sm:text-sm text-emerald-300">
            {snippet.code}
          </pre>
          <div className="mt-4">
            <Link
              to="/snippets"
              className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              ← Browse all snippets
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
