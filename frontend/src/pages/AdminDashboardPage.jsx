import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { adminApi } from "../services/api.js";

export function AdminDashboardPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const analyticsQuery = useQuery({
    queryKey: ["admin-analytics"],
    queryFn: adminApi.analytics,
    enabled: isAdmin,
  });

  const usersQuery = useQuery({
    queryKey: ["admin-users"],
    queryFn: adminApi.users,
    enabled: isAdmin,
  });

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        title="Admin Dashboard"
        description="Manage registered users, roles, tool availability, and platform analytics."
        frs={["FR-09 (Role/Status Mutation & Tool Moderation UI — Unbuilt)"]}
        apis={[
          "PATCH /api/v1/admin/users/:id/role",
          "PATCH /api/v1/admin/users/:id/status",
        ]}
      />

      {!isAdmin ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
          Administrator role (`admin`) is required to view live user management and analytics.
        </div>
      ) : (
        <div className="space-y-6">
          {analyticsQuery.data?.analytics && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs text-slate-500">Total Users</p>
                <p className="mt-1 text-2xl font-bold">
                  {analyticsQuery.data.analytics.totalUsers}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs text-slate-500">Total Snippets</p>
                <p className="mt-1 text-2xl font-bold">
                  {analyticsQuery.data.analytics.totalSnippets}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs text-slate-500">Active Tools</p>
                <p className="mt-1 text-2xl font-bold">
                  {analyticsQuery.data.analytics.activeTools}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs text-slate-500">Storage Mode</p>
                <p className="mt-1 text-lg font-bold uppercase">
                  {analyticsQuery.data.analytics.storageMode}
                </p>
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold">Registered Users</h2>
            <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {(usersQuery.data?.users ?? []).map((u) => (
                <li key={u.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-semibold">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.email}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold dark:bg-slate-800">
                    {u.role}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
