# DevBox Architecture

> **Status:** Active Development (aligned with [SRS.md](./SRS.md))

---

## 1. High-Level Overview

DevBox is designed as a modular monorepo using the **MERN Stack (JavaScript / React JSX + ES Modules)**:

```text
User (Browser)
   │
   ├──► Standalone Client-Side Tools (execute directly in browser)
   │
   └──► React Frontend (Vite + React JSX + Tailwind CSS + React Router + TanStack Query)
             │
             ▼  REST API (/api/v1, JSON over HTTPS)
        Express.js Backend (Node.js + ES Modules)
             │
             ▼  Mongoose ODM (with in-memory fallback when MONGODB_URI is unset)
        MongoDB (MongoDB Atlas)
```

---

## 2. Directory Responsibilities

| Directory | Responsibility |
| --- | --- |
| `frontend/` | React + Vite + Tailwind CSS web application, React Router pages, TanStack Query client, and modular developer tools under `src/tools/<tool-id>/` |
| `backend/` | Express.js REST API, authentication, business logic, and Mongoose models (`src/models/`) |
| `packages/` | Shared packages, including `packages/tool-contracts` for the `DevBoxTool` JSDoc contract |
| `tests/` | Cross-module and end-to-end integration tests |
| `scripts/` | Monorepo developer runner (`scripts/dev.mjs`) |
| `docs/` | Project specification (`SRS.md`), architecture, roadmap, setup guide, and FAQ |
| `.github/` | Issue/PR templates, funding config, and GitHub Actions workflows |

---

## 3. Frontend Architecture

- **Core Stack:** React 19, JavaScript (ES Modules / JSX), Vite 6, Tailwind CSS v4, React Router, TanStack Query.
- **Standalone Execution:** Browser-based utilities (e.g., JSON Formatter, Regex Tester, JWT Decoder, Base64, UUID Generator) execute client-side without requiring backend calls.
- **Personalized Features:** Dashboard, saved snippets, favorites, and admin views communicate with the backend API via TanStack Query.

---

## 4. Backend Architecture

- **Core Stack:** Node.js, Express.js, JavaScript (ES Modules).
- **API Prefix:** All endpoints are versioned under `/api/v1`:
  - `/api/v1/health` – Service health check
  - `/api/v1/auth/*` – Registration, login, current user
  - `/api/v1/snippets/*` & `/api/v1/shared/:token` – Snippet CRUD and public sharing
  - `/api/v1/favorites/*` – User favorite tools
  - `/api/v1/tools/*` – Tool metadata and discovery
  - `/api/v1/admin/*` – User/role management and platform analytics (planned)
- **Deployment:** Frontend on **Netlify** (`netlify.toml`), Backend on **Render** (`render.yaml`), Database on **MongoDB Atlas**.

---

## 5. Database Architecture

MongoDB (via Mongoose ODM) stores persistent application data across five primary collections:

1. **Users** – Account credentials (`passwordHash`), profile info, `role`, and `isActive` status.
2. **Tools** – Registered tool metadata (`toolId`, `name`, `description`, `category`, `tags`, `route`, `status`).
3. **Snippets** – User code snippets with `language`, `tags`, `isPublic`, and optional `shareToken`.
4. **Favorites** – User-to-tool bookmarks with a unique compound index on `(userId, toolId)`.
5. **Tool Usage History** – Optional per-user usage tracking (`lastUsedAt`, `usageCount`).

---

## 6. Authentication & Authorization

- **Authentication:** JWT-based session authentication (`jsonwebtoken` + `bcryptjs` password hashing).
- **Roles:** `Guest`, `Registered User`, `Contributor`, `Moderator`, and `Admin`.
- **Authorization:** Protected routes enforce JWT verification and ownership/role checks; private snippets are never exposed via public sharing endpoints.

---

## 7. Modular Tool Architecture

Every utility is self-contained in its own directory under `frontend/src/tools/<tool-id>/` and registered via the shared `DevBoxTool` contract in `packages/tool-contracts/src/index.js`:

```javascript
/**
 * @typedef {Object} DevBoxTool
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} category
 * @property {string[]} tags
 * @property {string} path
 * @property {string} icon
 * @property {unknown} component
 * @property {boolean} isPublic
 */
```

This keeps each tool decoupled so contributors can build and test utilities independently without modifying unrelated modules.
