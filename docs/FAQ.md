# Frequently Asked Questions (FAQ)

### What is DevBox?
DevBox is an open-source, modular developer productivity platform providing browser-based utilities, reusable code snippet management, and a shared tool architecture so contributors can build independent tools cleanly.

### What is the current status of the project?
DevBox is in **Phase 1 (Repository Preparation)**. The requirements specification (`docs/SRS.md`), repository structure, and contributor documentation are in place. Frontend and backend scaffolding will happen in Phase 2.

### What tech stack will DevBox use?
DevBox is planned on the **MERN Stack with TypeScript**:
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query
- **Backend:** Node.js, Express.js, TypeScript, JWT
- **Database:** MongoDB with Mongoose ODM

### Can I contribute a new developer tool?
Yes! Once the Phase 2 foundation and `packages/tool-contracts` are set up, contributors will be able to create self-contained tool modules implementing the `DevBoxTool` interface. See [.github/CONTRIBUTING.md](../.github/CONTRIBUTING.md) for the workflow.

### Do I need to create an account to use the tools?
No. According to `docs/SRS.md`, public developer utilities will be usable without mandatory registration. An account will only be required for personalized features such as saving snippets, bookmarking favorites, and viewing usage history.

### How do I report a bug or suggest a feature?
Use the GitHub Issue Templates in `.github/ISSUE_TEMPLATE/` (Bug Report or Feature Request). For security issues, please follow [SECURITY.md](../SECURITY.md).
