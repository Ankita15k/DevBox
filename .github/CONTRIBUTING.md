# Contributing to DevBox

Thank you for your interest in contributing to **DevBox**! We welcome contributions from developers, students, and open-source contributors of all experience levels.

Before getting started, please review:
- [docs/SRS.md](../docs/SRS.md) for project requirements and scope
- [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md) for system and modular tool design
- [docs/ROADMAP.md](../docs/ROADMAP.md) for current development phases

---

## Contributor Workflow

### 1. Fork the Repository

Click the **Fork** button on [Ankita15k/DevBox](https://github.com/Ankita15k/DevBox) to create a copy under your GitHub account.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR-USERNAME/DevBox.git
cd DevBox
```

### 3. Add the Upstream Remote

```bash
git remote add upstream https://github.com/Ankita15k/DevBox.git
```

### 4. Sync Your `main` Branch

```bash
git checkout main
git pull upstream main
```

### 5. Find or Claim an Issue

- Check the [Issues](https://github.com/Ankita15k/DevBox/issues) tab for open tasks (look for `good first issue` or `help wanted`).
- Comment on an issue before starting work so maintainers can assign it and avoid duplicate effort.
- For new ideas or bugs, open an issue using the provided templates first.

### 6. Create a Feature Branch

Use a clear, descriptive branch name:

```bash
git checkout -b feature/issue-12-json-formatter
```

Suggested branch prefixes:
- `feature/` – new tools or features
- `fix/` – bug fixes
- `docs/` – documentation updates
- `chore/` – tooling, CI, or maintenance

### 7. Make Your Changes and Commit

Follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages:

```bash
git add .
git commit -m "feat: add JSON formatter"
```

Common commit prefixes:
- `feat:` – new feature or tool
- `fix:` – bug fix
- `docs:` – documentation changes
- `style:` – formatting/linting changes (no logic change)
- `refactor:` – code restructuring without behavior change
- `test:` – adding or updating tests
- `chore:` – build, CI, or dependency updates

### 8. Push Your Branch

```bash
git push origin feature/issue-12-json-formatter
```

### 9. Open a Pull Request

Open a pull request against `main` on [Ankita15k/DevBox](https://github.com/Ankita15k/DevBox) and fill out the [Pull Request Template](./PULL_REQUEST_TEMPLATE.md).

---

## Coding Standards

- **TypeScript:** Use TypeScript across frontend and backend with explicit types and clean interfaces.
- **Modularity:** Every developer tool must be self-contained in its own directory and implement the shared `DevBoxTool` contract without modifying unrelated tools.
- **Formatting:** Follow `.editorconfig` (2-space indentation, LF line endings, UTF-8).
- **Security:** Never commit `.env` files, API keys, or secrets. Validate all user inputs.

---

## Testing Changes

Before opening a pull request:
1. Run the relevant unit and integration tests for the modules you touched.
2. Verify that existing tools and pages continue to work without regressions.
3. Ensure linting and type-checking pass cleanly.

*(Exact test commands will be documented in [docs/SETUP.md](../docs/SETUP.md) as the frontend and backend packages are initialized.)*

---

## Code Review and Merging Rules

- Every pull request requires review and approval from at least one maintainer before merging.
- All automated CI checks (lint, type-check, and tests) must pass.
- Pull requests should stay focused on a single issue or tool to keep reviews fast and clean.
- Maintainers may request changes or suggest improvements—please respond respectfully and push updates to the same branch.
