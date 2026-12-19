import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { PageHeader } from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { favoritesApi } from "../services/api.js";
import { IMPLEMENTED_TOOLS } from "../tools/registry.js";

export function FavoritesPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const favoritesQuery = useQuery({
    queryKey: ["favorites"],
    queryFn: favoritesApi.list,
    enabled: Boolean(user),
  });

  const addMutation = useMutation({
    mutationFn: favoritesApi.add,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["favorites"] }),
  });

  const removeMutation = useMutation({
    mutationFn: favoritesApi.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["favorites"] }),
  });

  const favoriteIds = new Set(favoritesQuery.data?.favorites ?? []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        title="Favorite Tools"
        description="Bookmark your most-used developer utilities for instant access."
      />

      {!user ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Please sign in to save and manage favorite tools.
          </p>
          <Link
            to="/login"
            className="mt-4 inline-flex rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
          >
            Login
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {IMPLEMENTED_TOOLS.map((tool) => {
            const isFav = favoriteIds.has(tool.id);
            return (
              <div
                key={tool.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <Link
                    to={tool.path}
                    className="text-base font-bold text-slate-900 hover:text-indigo-600 dark:text-white"
                  >
                    {tool.name}
                  </Link>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {tool.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    isFav
                      ? removeMutation.mutate(tool.id)
                      : addMutation.mutate(tool.id)
                  }
                  aria-label={isFav ? "Remove favorite" : "Add favorite"}
                  className={`rounded-full p-2 transition-colors ${
                    isFav
                      ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400"
                      : "bg-slate-100 text-slate-400 hover:text-rose-500 dark:bg-slate-800"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
