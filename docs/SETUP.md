# Local Development Setup

## Prerequisites

- **Git**
- **Node.js** (v20+ LTS recommended)
- **npm** (v10+)

---

## Quick Start

1. **Install dependencies across all workspaces:**

   ```bash
   npm install
   ```

2. **Configure backend environment (optional for initial run):**

   ```bash
   cp backend/.env.example backend/.env
   ```

   *(The initial Express API runs with an in-memory seed store so you can start developing immediately without a local MongoDB instance.)*

3. **Start the backend API (`http://localhost:5000`):**

   ```bash
   npm run dev:backend
   ```

4. **Start the frontend app (`http://localhost:5173`):**

   ```bash
   npm run dev:frontend
   ```

5. **Typecheck & build all workspaces:**

   ```bash
   npm run typecheck
   npm run build
   ```
