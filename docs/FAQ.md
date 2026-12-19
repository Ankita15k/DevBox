# Frequently Asked Questions (FAQ)

### What is DevBox?
DevBox is an open-source, modular developer productivity platform providing browser-based utilities, reusable code snippet management, and a shared tool architecture so contributors can build independent tools cleanly.

### What is the current status of the project?
DevBox is in active development. The requirements specification (`docs/SRS.md`), monorepo, foundational Express API, React + Tailwind CSS frontend, and all 10 initial modular developer utilities are in place.

### What tech stack does DevBox use?
DevBox uses the **MERN Stack with JavaScript (ES Modules / React JSX)**:
- **Frontend:** React 19, Vite 6, Tailwind CSS v4, React Router, TanStack Query (deployed on **Netlify**)
- **Backend:** Node.js, Express.js, JWT, bcryptjs (deployed on **Render**)
- **Database:** MongoDB with Mongoose ODM (with an automatic in-memory fallback for local development without a database)

### Can I contribute a new developer tool?
Yes! Contributors can create self-contained tool modules under `frontend/src/tools/<tool-id>/` following the `DevBoxTool` contract in `packages/tool-contracts/src/index.js`. See [CONTRIBUTING.md](../CONTRIBUTING.md) for the workflow.

### Do I need to create an account to use the tools?
No. All public developer utilities run directly in the browser without registration. An account is only required for personalized features such as saving snippets and bookmarking favorites.

### How do I report a bug or suggest a feature?
Use the GitHub Issue Templates in `.github/ISSUE_TEMPLATE/` (Bug Report, Feature Request, Good First Issue, New Tool Proposal, or Documentation Update). For security issues, please follow [SECURITY.md](../SECURITY.md).
