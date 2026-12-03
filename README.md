# DevBox – Modular Component & Micro-Tool Library

> **Status:** In Development (Specification Phase)  
> **Architecture:** Modular Monorepo (MERN Stack + TypeScript)

DevBox is a centralized developer productivity platform offering a collection of independent, browser-based developer utilities. It enables developers to run common programming tools, organize reusable code snippets, bookmark favorite utilities, and share snippets publicly—all within a modular architecture where new tools can be developed and integrated independently.

For the full specification, see [SRS.md](./SRS.md).

---

## Key Features

- **Developer Tool Library:** Categorized, searchable, and tag-filterable collection of browser-based utilities accessible without mandatory registration.
- **Modular Tool Architecture:** Every utility is a self-contained React component following a shared TypeScript contract (`DevBoxTool`), allowing contributors to build tools without modifying unrelated modules.
- **Personal Developer Dashboard:** Quick access to recently used tools, favorite utilities, saved snippets, and user profile details.
- **Snippet Management & Public Sharing:** Create, edit, tag, and search code snippets with optional unique public share URLs and revocable access.
- **Authentication & Role-Based Access Control:** Secure JWT-based authentication supporting Guest, Registered User, Contributor, Moderator, and Admin roles.
- **Administrative Panel:** User and role management, tool approval/availability controls, content moderation, and basic usage analytics.

---

## Planned Developer Utilities

| Tool | Core Functionality |
| --- | --- |
| **JSON Formatter** | Format, validate, and minify JSON |
| **Regex Tester** | Test regular expressions against input text |
| **JWT Decoder** | Decode JWT header and payload |
| **Markdown Previewer** | Convert Markdown into formatted output |
| **Color Palette Generator** | Generate and copy color palettes |
| **Base64 Encoder/Decoder** | Encode and decode Base64 strings |
| **UUID Generator** | Generate unique identifiers |
| **CSS Shadow Generator** | Generate CSS `box-shadow` properties |
| **URL Parser** | Extract URL components |
| **Hash Generator** | Generate supported cryptographic hashes |

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query |
| **Backend** | Node.js, Express.js, TypeScript, REST APIs (`/api/v1`), JWT Authentication |
| **Database** | MongoDB, Mongoose ODM |
| **Deployment & CI/CD** | Vercel (Frontend), Render (Backend), MongoDB Atlas (Database), GitHub Actions |

---

## Modular Tool Contract

Tools are designed to be self-contained and registered using a shared TypeScript interface (planned under `packages/tool-contracts`):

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

Adding a new utility follows a standardized flow:
1. Create a dedicated directory for the tool (component, helpers, validation, and unit tests).
2. Implement the `DevBoxTool` interface.
3. Register the tool metadata in coordination with the central registry.
4. Submit a pull request with tests.

---

## API Overview

All backend endpoints are planned under the `/api/v1` prefix:

- **Auth:** `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/refresh`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/me`
- **Snippets:** `/snippets`, `/snippets/:id`, `/snippets/:id/share`, `/shared/:token`
- **Favorites:** `/favorites`, `/favorites/:toolId`
- **Tools:** `/tools`, `/tools/:toolId`
- **Admin:** `/admin/users`, `/admin/users/:id/role`, `/admin/users/:id/status`, `/admin/analytics`

---

## Project Roadmap

1. **Phase 1 – Foundation:** Monorepo setup, frontend/backend scaffolding, MongoDB connection, shared UI components, tool interface & registry, and GitHub workflows.
2. **Phase 2 – Core Utilities:** Implementation of the initial 10 standalone developer tools.
3. **Phase 3 – User Management:** Authentication, personal dashboard, snippet CRUD, favorites, and usage history.
4. **Phase 4 – Advanced Features:** Public snippet sharing, RBAC, admin dashboard, rate limiting, and community tool submissions.
5. **Phase 5 – Quality & Deployment:** Automated frontend/backend/integration testing, security hardening, performance optimization, and production deployment.

---

## Contributing

Contributions are welcome once the Phase 1 foundation is in place. All contributors should follow the shared `DevBoxTool` contract and include appropriate unit tests and documentation updates for new modules. See [SRS.md](./SRS.md) for detailed functional, non-functional, and testing requirements.
