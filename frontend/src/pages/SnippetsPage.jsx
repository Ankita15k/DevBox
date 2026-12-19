import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Share2, Trash2 } from "lucide-react";
import { PageHeader } from "../components/PageHeader.jsx";
import { snippetsApi } from "../services/api.js";

export function SnippetsPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const snippetsQuery = useQuery({
    queryKey: ["snippets", search],
    queryFn: () => snippetsApi.list(search),
  });

  const createMutation = useMutation({
    mutationFn: snippetsApi.create,
    onSuccess: () => {
      setTitle("");
      setCode("");
      queryClient.invalidateQueries({ queryKey: ["snippets"] });
    },
    onError: (err) => setError(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: snippetsApi.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["snippets"] }),
  });

  const shareMutation = useMutation({
    mutationFn: snippetsApi.share,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["snippets"] }),
  });

  const handleCreate = (e) => {
    e.preventDefault();
    setError("");
    createMutation.mutate({ title, language, code, isPublic: true });
  };

  const snippets = snippetsQuery.data?.snippets ?? [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        title="Saved Snippets"
        description="Create, search, manage, and share reusable code snippets."
        frs={["FR-05 (Edit Snippet & Tag Filtering UI — Unbuilt)"]}
        apis={["PUT /api/v1/snippets/:id"]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 h-fit dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            New Snippet
          </h2>
          {error && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              {error}
            </p>
          )}
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Snippet title"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="javascript">JavaScript</option>
            <option value="json">JSON</option>
            <option value="css">CSS</option>
            <option value="sql">SQL</option>
            <option value="markdown">Markdown</option>
          </select>
          <textarea
            rows={5}
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your code snippet..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
          />
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="w-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            {createMutation.isPending ? "Saving..." : "Save Snippet"}
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search snippets..."
            className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />

          {snippets.map((snippet) => {
            const id = snippet._id || snippet.id;
            return (
              <div
                key={id}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {snippet.title}
                    </h3>
                    <span className="text-xs text-slate-500">{snippet.language}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {snippet.shareToken ? (
                      <Link
                        to={`/shared/${snippet.shareToken}`}
                        className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                      >
                        <Share2 className="h-3 w-3" />
                        Shared Link
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => shareMutation.mutate(id)}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold dark:border-slate-700"
                      >
                        <Share2 className="h-3 w-3" />
                        Share
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteMutation.mutate(id)}
                      aria-label="Delete snippet"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-3 font-mono text-xs text-emerald-300">
                  {snippet.code}
                </pre>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
