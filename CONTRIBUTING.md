# Contributing to DevBox

First off, **thank you for considering contributing to DevBox!** 🎉  
Whether this is your very first open-source pull request or you're an experienced developer, you're warmly welcome here. Every contribution — big or small — helps make DevBox better for the entire developer community.

> **⭐ Enjoying DevBox?**  
> If you find this project useful, please consider giving the repository a **Star** on [GitHub (Ankita15k/DevBox)](https://github.com/Ankita15k/DevBox)! It supports the project, helps other developers discover it, and keeps the community growing.

---

## Quick Links

- [Project Overview](./README.md)
- [Local Setup Guide](./docs/SETUP.md)
- [Software Requirements Specification (SRS)](./docs/SRS.md)
- [Predefined API & Page Specification](./docs/API_SPEC.md)
- [Contributor Implementation Plan (145+ Tools)](./IMPLEMENTATION_PLAN.md)
- [System Architecture](./docs/ARCHITECTURE.md)
- [Development Roadmap](./docs/ROADMAP.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Security Policy](./SECURITY.md)

---

## Ways You Can Contribute

You don't need to be a senior engineer to contribute. Here are ways to help at every level:

| Experience Level | Ways to Contribute |
| :--- | :--- |
| **Beginner / First-Time** | Star the repo, fix typos in docs, improve README/guides, report bugs, suggest features, pick up `good first issue` tasks |
| **Intermediate** | Improve UI/UX & responsive design, add dark-mode polish, enhance existing tools, write tests, refine validation & error messages |
| **Advanced** | Build new modular developer tools, extend `/api/v1` backend endpoints, improve CI/CD workflows, review PRs, help with architecture & security |

---

## Before You Start

1. Read and follow our [Code of Conduct](./CODE_OF_CONDUCT.md).
2. Browse the [Issues](https://github.com/Ankita15k/DevBox/issues) tab — look for `good first issue` or `help wanted` labels if you're new.
3. Check if an issue already exists for your idea or bug to avoid duplicate work.
4. Comment on the issue you'd like to work on and **wait to be assigned** before opening a pull request.

---

## Step-by-Step Contributor Workflow

### Quick PR Workflow Summary

Every contributor should follow this exact workflow:

```bash
# Fork and clone DevBox
git clone https://github.com/USERNAME/DevBox.git
cd DevBox

# Add original repository
git remote add upstream https://github.com/Ankita15k/DevBox.git

# Synchronize dev
git fetch upstream
git checkout dev
git pull upstream dev

# Create feature branch
git checkout -b feature/json-formatter

# Make changes
git add .
git commit -m "feat: add JSON formatter"

# Push feature branch
git push origin feature/json-formatter
```

Then open a Pull Request on GitHub targeting **`dev`**:
- **Base branch:** `dev`
- **Compare:** `feature/json-formatter → dev`

---

### 1. ⭐ Star the Repository

Visit [Ankita15k/DevBox](https://github.com/Ankita15k/DevBox) and click the **Star** button in the top-right corner.

### 2. Fork the Repository

Click the **Fork** button in the top-right corner of [Ankita15k/DevBox](https://github.com/Ankita15k/DevBox) to create your own copy under your GitHub account.

### 3. Clone Your Fork

Replace `YOUR-USERNAME` with your GitHub username:

```bash
git clone https://github.com/YOUR-USERNAME/DevBox.git
cd DevBox
```

### 4. Add the Upstream Remote

This connects your local copy to the original repository so you can pull the latest updates:

```bash
git remote add upstream https://github.com/Ankita15k/DevBox.git
```

Verify your remotes:

```bash
git remote -v
```

### 5. Install Dependencies & Run Locally

Make sure you have **Node.js v20+** and **Git** installed, then install workspace dependencies from the repository root:

```bash
npm install
```

Start both the backend (`http://localhost:5000`) and frontend (`http://localhost:5173`) together:

```bash
npm run dev
```

*(Or run them in separate terminals with `npm run dev:backend` and `npm run dev:frontend`.)*

See [docs/SETUP.md](./docs/SETUP.md) for environment variable and deployment details.

### 6. Sync Your `dev` Branch

All contributor pull requests must target the **`dev`** branch (only `@Ankita15k` can open PRs targeting `main`; unauthorized PRs to `main` are automatically closed). Before creating a feature branch, sync `dev`:

```bash
git fetch upstream
git checkout dev
git pull upstream dev
```

### 7. Create a Feature Branch

Always work on a new branch — never commit directly to `main`.

```bash
git checkout -b feature/issue-12-base64-tool
```

Recommended branch naming conventions:

| Prefix | When to Use | Example |
| :--- | :--- | :--- |
| `feature/` | New tool or feature | `feature/issue-12-color-converter` |
| `fix/` | Bug fix | `fix/issue-18-json-error-message` |
| `docs/` | Documentation updates | `docs/issue-21-update-setup` |
| `style/` | Visual/CSS or formatting changes | `style/issue-25-navbar-spacing` |
| `refactor/` | Code cleanup without behavior change | `refactor/issue-30-api-helper` |
| `test/` | Adding or updating tests | `test/issue-34-tools-endpoint` |
| `chore/` | Tooling, CI, or dependency updates | `chore/issue-38-ci-cache` |

### 8. Make Your Changes & Test Locally

Keep your changes focused on the issue you were assigned. Before committing:

1. Test your changes in the browser (both **light mode** and **dark mode**, and on mobile + desktop widths).
2. If you touched backend routes, verify the endpoint (e.g., `http://localhost:5000/api/v1/health`).
3. Run the production build and tests from the repo root:

```bash
npm run build
npm test
```

4. Check that you haven't modified unrelated files or committed `.env` / secrets:

```bash
git status
git diff
```

### 9. Commit Your Changes

We follow [Conventional Commits](https://www.conventionalcommits.org/) so our project history stays clear and readable:

```bash
git add .
git commit -m "feat: add URL encoder utility"
```

| Commit Prefix | Purpose |
| :--- | :--- |
| `feat:` | New feature or developer tool |
| `fix:` | Bug fix |
| `docs:` | Documentation changes |
| `style:` | Formatting or UI styling (no logic change) |
| `refactor:` | Code restructuring without behavior change |
| `test:` | Adding or updating tests |
| `chore:` | Build, CI, config, or maintenance tasks |

### 10. Push Your Branch

```bash
git push origin feature/issue-12-base64-tool
```

### 11. Open a Pull Request

1. Go to [Ankita15k/DevBox](https://github.com/Ankita15k/DevBox) on GitHub.
2. Click **Compare & pull request** next to your recently pushed branch.
3. **Important:** Set the base branch to **`dev`** (not `main`).
4. Fill out the [Pull Request Template](./.github/PULL_REQUEST_TEMPLATE.md) clearly:
   - Summarize what changed and why.
   - Link the related issue (e.g., `Closes #12`).
   - Include screenshots or GIFs for any UI changes.
5. Submit the PR and keep an eye on review comments!

### 12. Sync After Your PR Is Merged (or When Behind `dev`)

```bash
git checkout dev
git pull upstream dev
git push origin dev
```

If an open PR branch needs updates from `dev`:

```bash
git checkout your-branch-name
git merge dev
git push origin your-branch-name
```

---

## Adding a New Developer Tool

DevBox uses a modular monorepo layout (`frontend/`, `backend/`, and `packages/tool-contracts/`). When adding a new utility:

1. Pick a planned tool from [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) and check [docs/SRS.md](./docs/SRS.md) and [packages/tool-contracts/src/index.js](./packages/tool-contracts/src/index.js) for the shared `DevBoxTool` contract shape (`id`, `name`, `description`, `category`, `tags`, `path`, `icon`, `isPublic`, `status`).
2. Add the tool metadata in `frontend/src/tools/registry.js` and (if exposed via the API) `backend/src/data/tools.seed.js`.
3. Implement the tool UI/logic cleanly without modifying unrelated tools.
4. Handle invalid input gracefully with clear, user-friendly error messages.
5. Verify responsiveness, light/dark mode support, and that `npm run build` succeeds.

---

## Coding Standards

- **JavaScript & React (ES Modules):** Use `.js` for logic/backend files and `.jsx` for React components.
- **Styling:** Use **Tailwind CSS v4** utility classes and ensure components look clean in both light and dark modes (`dark:` variants).
- **Formatting:** Follow [`.editorconfig`](./.editorconfig) (UTF-8, LF line endings, 2-space indentation, final newline).
- **Modularity:** Keep components and functions small, readable, and focused on a single responsibility.
- **Security:** Never commit `.env` files, API keys, database credentials, or secrets. Always validate user inputs.

---

## Reporting Bugs & Requesting Features

- **Bug Report:** Open an issue using the [Bug Report Template](./.github/ISSUE_TEMPLATE/bug_report.yml). Include steps to reproduce, expected vs. actual behavior, and your OS/browser/Node version.
- **Feature Request:** Open an issue using the [Feature Request Template](./.github/ISSUE_TEMPLATE/feature_request.yml). Check [docs/ROADMAP.md](./docs/ROADMAP.md) first to see if it's already planned.
- **Security Vulnerability:** **Do not** open a public issue. Follow [SECURITY.md](./SECURITY.md) to report it privately.

---

## Code Review & Merging Rules

- Every pull request needs at least one maintainer review and approval before merging.
- All automated CI checks (build and tests in `.github/workflows/ci.yml`) must pass.
- Keep pull requests small and focused on **one issue or feature**.
- Feedback is part of learning and building great software — please respond respectfully and push requested updates to the same branch.

---

## Need Help?

Stuck on a Git command, local setup, or how a part of DevBox works?  
Don't hesitate to comment on your assigned issue or open a question — we're happy to help!

**Happy Coding! 🚀**
