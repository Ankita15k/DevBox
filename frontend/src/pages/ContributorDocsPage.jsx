import { PageHeader } from "../components/PageHeader.jsx";

const PAGE_FR_API_MAP = [
  { page: "Landing Page", route: "/", frs: "FR-02, FR-03, FR-10", apis: "GET /api/v1/health, GET /api/v1/tools" },
  { page: "Login Page", route: "/login", frs: "FR-01", apis: "POST /api/v1/auth/login" },
  { page: "Registration Page", route: "/register", frs: "FR-01", apis: "POST /api/v1/auth/register" },
  { page: "Developer Dashboard", route: "/dashboard", frs: "FR-04, FR-06", apis: "GET /api/v1/auth/me, GET /api/v1/favorites, GET /api/v1/snippets" },
  { page: "Tools Explorer", route: "/tools", frs: "FR-02, FR-03, FR-10", apis: "GET /api/v1/tools" },
  { page: "Individual Tool Page", route: "/tools/:toolId", frs: "FR-02, FR-03, FR-08", apis: "GET /api/v1/tools/:toolId" },
  { page: "Saved Snippets", route: "/snippets", frs: "FR-05, FR-07, FR-10", apis: "GET/POST/PUT/DELETE /api/v1/snippets, POST/DELETE /api/v1/snippets/:id/share" },
  { page: "Favorite Tools", route: "/favorites", frs: "FR-06", apis: "GET/POST/DELETE /api/v1/favorites" },
  { page: "Public Snippet Viewer", route: "/shared/:token", frs: "FR-07", apis: "GET /api/v1/shared/:token" },
  { page: "User Profile", route: "/profile", frs: "FR-01, FR-04", apis: "GET /api/v1/auth/me, PATCH /api/v1/auth/profile" },
  { page: "Admin Dashboard", route: "/admin", frs: "FR-09", apis: "GET /api/v1/admin/users, PATCH /api/v1/admin/users/:id/role|status, GET /api/v1/admin/analytics" },
  { page: "Contributor Docs", route: "/docs/contributing", frs: "FR-08, SRS §6", apis: "Contract & Tool Registry Reference" },
];

export function ContributorDocsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        title="Contributor Documentation & Contract Map"
        description="All pages and APIs are predefined below. Contributors build modular tools under frontend/src/tools/<tool-id>/ using packages/tool-contracts without creating new ad-hoc pages or APIs."
      />

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Page</th>
              <th className="px-4 py-3">Route</th>
              <th className="px-4 py-3">SRS FRs</th>
              <th className="px-4 py-3">Predefined APIs</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {PAGE_FR_API_MAP.map((row) => (
              <tr key={row.route}>
                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                  {row.page}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                  {row.route}
                </td>
                <td className="px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {row.frs}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-400">
                  {row.apis}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
