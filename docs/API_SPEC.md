# DevBox Predefined API & Page Specification

> **Contributor Rule (Architectural Lock):**  
> All frontend pages and backend `/api/v1` endpoints are **predefined** in this document. Contributors should **not** create new ad-hoc pages or API routes—build your modular tools under `frontend/src/tools/<tool-id>/` and connect only to the predefined contracts below.

---

## 1. Page-to-FR-to-API Matrix (All 12 SRS §9 Pages)

| # | Page | Frontend Route | Component File | SRS FRs | Predefined APIs Used |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | Landing Page | `/` | `frontend/src/App.jsx` | FR-02, FR-03, FR-10 | `GET /api/v1/health`, `GET /api/v1/tools` |
| 2 | Login Page | `/login` | `frontend/src/pages/LoginPage.jsx` | FR-01 | `POST /api/v1/auth/login`, `GET /api/v1/auth/me` |
| 3 | Registration Page | `/register` | `frontend/src/pages/RegisterPage.jsx` | FR-01 | `POST /api/v1/auth/register` |
| 4 | Developer Dashboard | `/dashboard` | `frontend/src/pages/DashboardPage.jsx` | FR-04, FR-06 | `GET /api/v1/auth/me`, `GET /api/v1/favorites`, `GET /api/v1/snippets` |
| 5 | Tools Explorer | `/tools` | `frontend/src/pages/ToolsExplorerPage.jsx` | FR-02, FR-03, FR-10 | `GET /api/v1/tools` |
| 6 | Individual Tool Page | `/tools/:toolId` | `frontend/src/pages/ToolPage.jsx` | FR-02, FR-03, FR-08 | `GET /api/v1/tools/:toolId` |
| 7 | Saved Snippets | `/snippets` | `frontend/src/pages/SnippetsPage.jsx` | FR-05, FR-07, FR-10 | `GET/POST/PUT/DELETE /api/v1/snippets`, `POST/DELETE /api/v1/snippets/:id/share` |
| 8 | Favorite Tools | `/favorites` | `frontend/src/pages/FavoritesPage.jsx` | FR-06 | `GET/POST/DELETE /api/v1/favorites` |
| 9 | Public Snippet Viewer | `/shared/:token` | `frontend/src/pages/SharedSnippetPage.jsx` | FR-07 | `GET /api/v1/shared/:token` |
| 10 | User Profile | `/profile` | `frontend/src/pages/ProfilePage.jsx` | FR-01, FR-04 | `GET /api/v1/auth/me`, `PATCH /api/v1/auth/profile` |
| 11 | Admin Dashboard | `/admin` | `frontend/src/pages/AdminDashboardPage.jsx` | FR-09 | `GET /api/v1/admin/users`, `PATCH /api/v1/admin/users/:id/role|status`, `GET /api/v1/admin/analytics` |
| 12 | Contributor Docs | `/docs/contributing` | `frontend/src/pages/ContributorDocsPage.jsx` | FR-08, SRS §6 | Reference view of predefined pages, FRs & APIs |

---

## 2. Base URL & Authentication Header

- **Base Prefix:** `/api/v1`
- **Local Dev:** `http://localhost:5000/api/v1`
- **Auth Header (for protected routes):** `Authorization: Bearer <jwt_token>`
- **Error Format:** `{ "error": "Human-readable error message" }`

---

## 3. Health Endpoint

### `GET /api/v1/health`
- **Access:** Public
- **Response `200`:**
  ```json
  {
    "status": "ok",
    "service": "devbox-api",
    "version": "0.1.0",
    "timestamp": "2026-12-19T00:00:00.000Z"
  }
  ```

---

## 4. Authentication Endpoints (`/api/v1/auth`) — FR-01

| Method | Endpoint | Auth | Request Body | Success Response |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Public | `{ name, email, password }` (`password` min 6 chars) | `201`: `{ token, user }` |
| `POST` | `/api/v1/auth/login` | Public | `{ email, password }` | `200`: `{ token, user }` |
| `POST` | `/api/v1/auth/logout` | Public | — | `200`: `{ message }` |
| `POST` | `/api/v1/auth/refresh` | Bearer JWT | — | `200`: `{ token }` |
| `POST` | `/api/v1/auth/forgot-password` | Public | `{ email }` | `200`: `{ message }` |
| `POST` | `/api/v1/auth/reset-password` | Public | `{ email, newPassword }` | `200`: `{ message }` |
| `GET` | `/api/v1/auth/me` | Bearer JWT | — | `200`: `{ user }` |
| `PATCH` | `/api/v1/auth/profile` | Bearer JWT | `{ name?, avatar? }` | `200`: `{ user }` |

---

## 5. Tools Endpoints (`/api/v1/tools`) — FR-02, FR-08, FR-10

| Method | Endpoint | Auth / Role | Query / Request Body | Success Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/tools` | Public | Query: `?q=&category=` | `200`: `{ count, tools }` |
| `GET` | `/api/v1/tools/:toolId` | Public | Param: `toolId` | `200`: `{ tool }` / `404` |
| `POST` | `/api/v1/tools` | Bearer JWT | `{ toolId, name, description, category, tags?, route?, icon? }` | `201`: `{ tool }` |
| `PUT` | `/api/v1/tools/:toolId` | Bearer JWT | `{ name?, description?, category?, tags?, status? }` | `200`: `{ tool }` |
| `DELETE` | `/api/v1/tools/:toolId` | Bearer JWT (`admin` / `moderator`) | — | `200`: `{ tool }` (marks `deprecated`) |

---

## 6. Snippets & Sharing Endpoints (`/api/v1/snippets`, `/api/v1/shared`) — FR-05, FR-07, FR-10

| Method | Endpoint | Auth | Query / Request Body | Success Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/snippets` | Public / User | Query: `?q=&language=` | `200`: `{ count, snippets }` |
| `POST` | `/api/v1/snippets` | Public / User | `{ title, code, description?, language?, tags?, isPublic? }` | `201`: `{ snippet }` |
| `GET` | `/api/v1/snippets/:id` | Public / User | Param: `id` | `200`: `{ snippet }` / `404` |
| `PUT` | `/api/v1/snippets/:id` | Public / User | `{ title?, description?, language?, code?, tags? }` | `200`: `{ snippet }` |
| `DELETE` | `/api/v1/snippets/:id` | Public / User | Param: `id` | `200`: `{ deleted }` |
| `POST` | `/api/v1/snippets/:id/share` | Public / User | — | `200`: `{ snippet }` (generates `shareToken`) |
| `DELETE` | `/api/v1/snippets/:id/share` | Public / User | — | `200`: `{ snippet }` (revokes `shareToken`) |
| `GET` | `/api/v1/shared/:token` | Public | Param: `token` | `200`: `{ snippet }` (only if `isPublic: true`) |

---

## 7. Favorites Endpoints (`/api/v1/favorites`) — FR-06

| Method | Endpoint | Auth | Request Body / Params | Success Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/favorites` | Bearer JWT | — | `200`: `{ favorites: string[] }` |
| `POST` | `/api/v1/favorites` | Bearer JWT | `{ toolId }` | `201`: `{ toolId }` |
| `DELETE` | `/api/v1/favorites/:toolId` | Bearer JWT | Param: `toolId` | `200`: `{ removed }` |

---

## 8. Admin Endpoints (`/api/v1/admin`) — FR-09

All `/api/v1/admin/*` endpoints require `Bearer JWT` with role `admin`.

| Method | Endpoint | Request Body / Params | Success Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/admin/users` | — | `200`: `{ count, users }` |
| `PATCH` | `/api/v1/admin/users/:id/role` | `{ role }` (`user`, `contributor`, `moderator`, `admin`) | `200`: `{ user }` |
| `PATCH` | `/api/v1/admin/users/:id/status` | `{ isActive: boolean }` | `200`: `{ user }` |
| `GET` | `/api/v1/admin/analytics` | — | `200`: `{ analytics: { totalUsers, totalSnippets, totalTools, activeTools, storageMode } }` |
