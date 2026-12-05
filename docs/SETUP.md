# Local Development Setup

> **Note:** DevBox is currently in **Phase 1 (Repository Preparation)**. The `frontend/` and `backend/` applications have not been initialized yet. This guide will be updated with exact install and run commands once Phase 2 (Project Foundation) begins.

---

## Prerequisites

When project packages are initialized, you will need:

- **Git**
- **Node.js** (LTS recommended, v20+)
- **npm** or **pnpm**
- **MongoDB** (local instance or MongoDB Atlas connection string, required once backend is initialized)

---

## Getting Started

1. **Fork and clone the repository:**

   ```bash
   git clone https://github.com/YOUR-USERNAME/DevBox.git
   cd DevBox
   ```

2. **Add the upstream remote:**

   ```bash
   git remote add upstream https://github.com/Ankita15k/DevBox.git
   ```

3. **Review the project docs:**
   - [SRS.md](./SRS.md) – Full software requirements
   - [ARCHITECTURE.md](./ARCHITECTURE.md) – Planned system & modular tool architecture
   - [CONTRIBUTING.md](../.github/CONTRIBUTING.md) – Git workflow, commit conventions, and PR rules

---

## Planned Environment Configuration

Once `backend/` and `frontend/` are scaffolded:
- Environment variables (such as MongoDB URI, JWT secrets, and API base URL) will be configured via `.env` files (never committed to Git).
- `.env.example` templates will be provided in `frontend/` and `backend/`.
