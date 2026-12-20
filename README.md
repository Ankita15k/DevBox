<div align="center">

<img src="frontend/public/logo.png" width="140" alt="DevBox Logo"/>

# DevBox – Modular Component & Micro-Tool Library

<p align="center">
  <strong>An all-in-one open-source developer toolbox built with React, Vite, Tailwind CSS, and Express.js.</strong>
</p>

<p align="center">
  Run browser-based developer utilities, search and filter tools in real time, and build modular tools independently — all in one clean monorepo.
</p>

<p align="center">

[![Documentation](https://img.shields.io/badge/📖_Setup_Guide-Read_Docs-success?style=for-the-badge)](./docs/SETUP.md)
[![Contributing](https://img.shields.io/badge/🤝_Contributing-Read_Guide-blue?style=for-the-badge)](./CONTRIBUTING.md)
[![Report Bug](https://img.shields.io/badge/🐛_Report_Bug-red?style=for-the-badge)](../../issues/new?template=bug_report.yml)
[![Request Feature](https://img.shields.io/badge/✨_Request_Feature-purple?style=for-the-badge)](../../issues/new?template=feature_request.yml)

<img src="https://img.shields.io/badge/version-0.1.0-blue?style=for-the-badge" alt="version"/>
<img src="https://img.shields.io/badge/PRs-welcome-teal?style=for-the-badge" alt="PRs Welcome"/>
<img src="https://img.shields.io/github/repo-size/Ankita15k/DevBox?style=for-the-badge" alt="Repo Size"/>
<img src="https://img.shields.io/badge/license-MIT-red?style=for-the-badge" alt="MIT License"/>
<img src="https://img.shields.io/badge/monorepo-npm_workspaces-pink?style=for-the-badge" alt="npm Workspaces"/>

</p>

<!-- Social & GitHub Stats -->
<p align="center">
  <a href="https://github.com/Ankita15k/DevBox"><img src="https://badges.frapsoft.com/os/v1/open-source.svg?v=103" alt="Open Source Love"/></a>
  <img src="https://img.shields.io/github/forks/Ankita15k/DevBox" alt="GitHub forks"/>
  <img src="https://img.shields.io/github/stars/Ankita15k/DevBox" alt="GitHub stars"/>
  <img src="https://img.shields.io/github/contributors/Ankita15k/DevBox" alt="GitHub contributors"/>
  <img src="https://img.shields.io/github/last-commit/Ankita15k/DevBox" alt="GitHub last commit"/>
</p>

</div>

---

## ⚡ Features

### Available Now
- 🧰 **11 Interactive Developer Utilities** — JSON Formatter, Regex Tester, JWT Decoder, Markdown Previewer, Color Palette Generator, Base64 Encoder, UUID Generator, CSS Shadow Generator, URL Parser, Hash Generator (SHA-256), and ROT13 Encoder/Decoder
- 🔍 **Instant Tool Search (`Ctrl + K`)** — Filter utilities in real time by name, category, or tag
- 🌙 **Dark & Light Mode** — Full theme toggle across the entire UI
- 🧩 **Modular Monorepo Architecture** — Shared `@devbox/tool-contracts` package for standardized tool definitions
- 📡 **REST API Foundation** — Express.js `/api/v1` endpoints for health checks, tool discovery, and snippets (runs immediately without requiring a database)

### Planned (see [docs/SRS.md](./docs/SRS.md) & [docs/ROADMAP.md](./docs/ROADMAP.md))
- 🔐 **Authentication & Profiles** — User registration, login, JWT sessions, and password reset
- 📊 **Personal Dashboard & Favorites** — Recently used tools, bookmarked utilities, and saved snippets
- 🔗 **Public Snippet Sharing** — Unique shareable URLs with revocable access
- 🛡️ **Role-Based Access & Admin Panel** — User, Contributor, Moderator, and Admin management

---

## 🛠 Engineering Stack

| Layer | Component |
| :--- | :--- |
| **Frontend** | `React 19`, `Vite 6`, `Tailwind CSS v4`, `Lucide React` |
| **Backend** | `Node.js`, `Express.js`, `CORS`, `dotenv` |
| **Monorepo** | `npm Workspaces` (`frontend`, `backend`, `packages/*`) |
| **Database (Planned)** | `MongoDB` + `Mongoose` |
| **Deployment** | `Netlify` (Frontend), `Render` (Backend) |
| **DevOps** | `GitHub Actions` |

---

## 📡 API Endpoints

DevBox exposes its foundational REST API under `/api/v1`.

### ❤️ Health Check

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Check API status, service name, and timestamp |

### 🧰 Tools

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/tools` | List available tools (supports `?q=` and `?category=`) |
| `GET` | `/api/v1/tools/:toolId` | Retrieve metadata for a single tool |

### 📝 Snippets

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/snippets` | List snippets (in-memory store for initial setup) |
| `POST` | `/api/v1/snippets` | Create a new snippet |

> **Note:** Additional planned endpoints for Authentication, Favorites, Public Sharing, and Admin operations are documented in [docs/SRS.md](./docs/SRS.md).

---

## 📂 Current Project Structure

```bash
DevBox/
│
├── backend/
│   ├── src/
│   │   ├── data/
│   │   │   └── tools.seed.js
│   │   ├── routes/
│   │   │   ├── health.routes.js
│   │   │   ├── snippets.routes.js
│   │   │   └── tools.routes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── logo.png
│   ├── src/
│   │   ├── components/
│   │   │   ├── CtaBanner.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── StatsBar.jsx
│   │   │   ├── ToolModal.jsx
│   │   │   ├── ToolkitSection.jsx
│   │   │   └── WhyDevBoxSection.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── tools/
│   │   │   └── registry.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── packages/
│   └── tool-contracts/
│       ├── src/
│       │   └── index.js
│       └── package.json
│
├── scripts/
│   └── dev.mjs
│
├── docs/
│   ├── API_SPEC.md
│   ├── ARCHITECTURE.md
│   ├── FAQ.md
│   ├── ROADMAP.md
│   ├── SETUP.md
│   └── SRS.md
│
├── tests/
│   └── README.md
│
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   ├── config.yml
│   │   ├── documentation.yml
│   │   ├── feature_request.yml
│   │   ├── good_first_issue.yml
│   │   └── new_tool_proposal.yml
│   ├── workflows/
│   │   ├── ai-issue-summary.yml
│   │   ├── ci.yml
│   │   ├── first-time-greeter.yml
│   │   ├── pr-auto-label.yml
│   │   └── pr-branch-guard.yml
│   ├── FUNDING.yml
│   └── PULL_REQUEST_TEMPLATE.md
│
├── .editorconfig
├── .gitignore
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── IMPLEMENTATION_PLAN.md
├── LICENSE
├── netlify.toml
├── package.json
├── render.yaml
└── SECURITY.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) v20+ (`npm` v10+)
- [Git](https://git-scm.com/)

### Installation

**1. Fork and clone the repository**

```bash
git clone https://github.com/<your-username>/DevBox.git
cd DevBox
```

**2. Install dependencies**

```bash
npm install
```

**3. Set up environment variables (optional for local dev)**

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

> Locally, both frontend and backend work out of the box without `.env` or MongoDB. For production, configure `CORS_ORIGIN` on Render and `VITE_API_BASE_URL` on Netlify.

**4. Run the application**

Start both backend and frontend together from the project root:

```bash
npm run dev
```

Or run them in separate terminals:

```bash
# Terminal 1 – Backend API
npm run dev:backend

# Terminal 2 – Frontend App
npm run dev:frontend
```

**5. Open the app**

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api/v1
- **Health Check:** http://localhost:5000/api/v1/health

### Production Deployment

- **Backend (Render):** Configured via [render.yaml](./render.yaml). Set `CORS_ORIGIN` to your Netlify URL.
- **Frontend (Netlify):** Configured via [netlify.toml](./netlify.toml). Set `VITE_API_BASE_URL` to your Render service URL.

---

## 📚 Documentation

- [Software Requirements Specification](./docs/SRS.md)
- [Predefined API & Page Specification](./docs/API_SPEC.md)
- [Contributor Implementation Plan (145+ Tools)](./IMPLEMENTATION_PLAN.md)
- [System Architecture](./docs/ARCHITECTURE.md)
- [Development Roadmap](./docs/ROADMAP.md)
- [Local Setup Guide](./docs/SETUP.md)
- [FAQ](./docs/FAQ.md)
- [Security Policy](./SECURITY.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)

---

## ✨ Contributors – The People Behind DevBox ✨

A heartfelt thanks to all the developers who help make **DevBox** better every day!

<p align="center">
  <a href="https://github.com/Ankita15k/DevBox/graphs/contributors">
    <img src="https://contrib.rocks/image?repo=Ankita15k/DevBox" alt="Contributors"/>
  </a>
</p>

---

## 🤝 Contributing

We welcome contributions from developers of all experience levels!

**Before you start:**
1. Read [CONTRIBUTING.md](./CONTRIBUTING.md) carefully.
2. Check [open issues](../../issues) — look for `good first issue` if you're new.
3. Comment on the issue you want to work on and wait to be assigned before opening a PR.
4. Target all contributor pull requests to the **`dev`** branch (`feature/your-branch → dev`). Only `@Ankita15k` can open PRs to `main`.
5. Follow our [Code of Conduct](./CODE_OF_CONDUCT.md).

**Quick PR Workflow:**

```bash
# Fork and clone DevBox
git clone https://github.com/USERNAME/DevBox.git
cd DevBox

# Add original repository & synchronize dev
git remote add upstream https://github.com/Ankita15k/DevBox.git
git fetch upstream
git checkout dev
git pull upstream dev

# Create feature branch, commit, and push
git checkout -b feature/json-formatter
git add .
git commit -m "feat: add JSON formatter"
git push origin feature/json-formatter
```

Then create a Pull Request with **Base branch: `dev`** (`feature/json-formatter → dev`).

---

<p align="center">
  🌟 Build • Share • Grow 🌟
  <br/>
  Made with 💖 for the Open Source Community
</p>
