import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { favoritesApi, snippetsApi } from "../services/api.js";
import { IMPLEMENTED_TOOLS } from "../tools/registry.js";

export function DashboardPage() {
  const { user } = useAuth();

  const snippetsQuery = useQuery({
    queryKey: ["snippets"],
    queryFn: () => snippetsApi.list(),
  });

  const favoritesQuery = useQuery({
    queryKey: ["favorites"],
    queryFn: () => favoritesApi.list(),
    enabled: Boolean(user),
  });

  const favoriteIds = favoritesQuery.data?.favorites ?? [];
  const favoriteTools = IMPLEMENTED_TOOLS.filter((t) => favoriteIds.includes(t.id));
  const snippets = snippetsQuery.data?.snippets ?? [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        title={user ? `Welcome back, ${user.name}` : "Developer Dashboard"}
        description="Quick access to your favorite utilities, saved snippets, and popular tools."
        frs={["FR-04 (Recently Used Tools History — Unbuilt)"]}
      />

      {!user && (
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
          You are viewing as a guest.{" "}
          <Link to="/login" className="font-semibold underline">
            Sign in
          </Link>{" "}
          to sync personal favorites and profile data.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Favorite Tools
            </h2>
            <Link to="/favorites" className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              Manage
            </Link>
          </div>
          {favoriteTools.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              No favorite tools saved yet.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {favoriteTools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.path}
                    className="block rounded-xl border border-slate-100 px-3 py-2 text-sm font-semibold text-slate-800 hover:border-indigo-300 dark:border-slate-800 dark:text-slate-200"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recent Snippets
            </h2>
            <Link to="/snippets" className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              View All
            </Link>
          </div>
          <ul className="mt-3 space-y-2">
            {snippets.slice(0, 4).map((s) => (
              <li
                key={s._id || s.id}
                className="rounded-xl border border-slate-100 px-3 py-2 text-sm dark:border-slate-800"
              >
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  {s.title}
                </p>
                <p className="text-xs text-slate-500">{s.language}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Popular Utilities
          </h2>
          <ul className="mt-3 space-y-2">
            {IMPLEMENTED_TOOLS.slice(0, 4).map((tool) => (
              <li key={tool.id}>
                <Link
                  to={tool.path}
                  className="block rounded-xl border border-slate-100 px-3 py-2 text-sm font-semibold text-slate-800 hover:border-indigo-300 dark:border-slate-800 dark:text-slate-200"
                >
                  {tool.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
