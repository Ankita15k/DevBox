# DevBox Architecture

> **Status:** Planned Architecture (aligned with [SRS.md](./SRS.md))  
> Implementation details may evolve as the Phase 1 foundation is built.

---

## 1. High-Level Overview

DevBox is designed as a modular monorepo using the **MERN Stack + TypeScript**:

```text
User (Browser)
   │
   ├──► Standalone Client-Side Tools (execute directly in browser)
   │
   └──► React Frontend (Vite + TypeScript + Tailwind CSS)
             │
             ▼  REST API (/api/v1, JSON over HTTPS)
        Express.js Backend (Node.js + TypeScript)
             │
             ▼  Mongoose ODM
        MongoDB (MongoDB Atlas)
```

---

## 2. Directory Responsibilities

| Directory | Responsibility |
| --- | --- |
| `frontend/` | React + Vite + TypeScript web application, shared UI components, routing, and modular developer tools |
| `backend/` | Express.js + TypeScript REST API, authentication, business logic, and Mongoose models |
| `packages/` | Shared TypeScript packages, including `packages/tool-contracts` for the `DevBoxTool` interface |
| `tests/` | Cross-module and end-to-end integration tests |
| `public/` | Static public assets |
| `docs/` | Project specification (`SRS.md`), architecture, roadmap, setup guide, and FAQ |
| `.github/` | Issue/PR templates, contribution guidelines, funding config, and GitHub Actions workflows |

---

## 3. Frontend Architecture

- **Core Stack:** React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query.
- **Standalone Execution:** Browser-based utilities (e.g., JSON Formatter, Regex Tester, JWT Decoder, Base64, UUID Generator) execute client-side without requiring backend calls.
- **Personalized Features:** Dashboard, saved snippets, favorites, and admin views communicate with the backend API via TanStack Query.

---

## 4. Backend Architecture

- **Core Stack:** Node.js, Express.js, TypeScript.
- **API Prefix:** All endpoints are versioned under `/api/v1`:
  - `/api/v1/auth/*` – Registration, login, logout, token refresh, password reset, current user
  - `/api/v1/snippets/*` & `/api/v1/shared/:token` – Snippet CRUD and public sharing
  - `/api/v1/favorites/*` – User favorite tools
  - `/api/v1/tools/*` – Tool metadata and registration
  - `/api/v1/admin/*` – User/role management and platform analytics
- **Security:** Password hashing (bcrypt/Argon2), input validation, rate limiting on auth and public endpoints, and role-based access control.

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

- **Authentication:** JWT-based session authentication with refresh support.
- **Roles:** `Guest`, `Registered User`, `Contributor`, `Moderator`, and `Admin`.
- **Authorization:** Protected routes and admin endpoints enforce JWT verification and role checks; private snippets are never exposed via public sharing endpoints.

---

## 7. Modular Tool Architecture

Every utility is self-contained in its own directory (component, subcomponents, styles, validation, helpers, unit tests, and optional API integration) and implements the shared `DevBoxTool` contract from `packages/tool-contracts`:

```typescript
export interface DevBoxTool {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  path: string;
  icon: string;
  component: React.ComponentType;
  isPublic: boolean;
}
```

This keeps each tool decoupled so contributors can build and test utilities independently without modifying unrelated modules.
