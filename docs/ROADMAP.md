# DevBox Development Roadmap

This roadmap tracks the planned stages of DevBox from repository setup to release, aligned with [SRS.md](./SRS.md) and the full tool backlog in [IMPLEMENTATION_PLAN.md](../IMPLEMENTATION_PLAN.md).

---

## Phase 1: Repository Preparation
- [x] Create repository
- [x] Set up repository folder structure
- [x] Add core documentation (`README.md`, `CONTRIBUTING.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `SETUP.md`, `FAQ.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`)
- [x] Add GitHub issue and pull request templates
- [ ] Configure GitHub labels and milestones
- [ ] Configure branch protection rules

## Phase 2: Project Foundation
- [x] Initialize `frontend/` (React + Vite + JavaScript JSX + Tailwind CSS + React Router + TanStack Query)
- [x] Initialize `backend/` (Node.js + Express + JavaScript ES Modules)
- [x] Set up `packages/tool-contracts` (`DevBoxTool` contract)
- [x] Configure MongoDB / Mongoose connection (with graceful in-memory fallback)
- [x] Set up shared UI layout, landing page, and tool routing
- [x] Configure GitHub Actions CI/CD workflows & Netlify/Render configs

## Phase 3: Core Utilities & User Features
- [x] Implement initial 10 modular developer utilities:
  - [x] JSON Formatter
  - [x] Regex Tester
  - [x] JWT Decoder
  - [x] Markdown Previewer
  - [x] Color Palette Generator
  - [x] Base64 Encoder/Decoder
  - [x] UUID Generator
  - [x] CSS Shadow Generator
  - [x] URL Parser
  - [x] Hash Generator
- [x] Implement user registration, login, and JWT authentication (`/api/v1/auth/*`)
- [ ] Implement personal developer dashboard UI
- [x] Implement snippet CRUD and favorite tools APIs (`/api/v1/snippets/*`, `/api/v1/favorites/*`)
- [ ] Implement tool usage history

## Phase 4: Advanced Features & Community
- [x] Implement public snippet sharing API (`/api/v1/shared/:token`)
- [ ] Implement role-based access control (Contributor, Moderator, Admin)
- [ ] Implement admin dashboard and analytics
- [ ] Add API rate limiting and security hardening
- [ ] Support community tool submissions and review workflow

## Phase 5: Testing & Release
- [x] Add foundational unit & API tests (`npm test`)
- [ ] Expand frontend component & E2E integration tests
- [ ] Security audit & performance optimization
- [ ] Deploy frontend (Netlify), backend (Render), and database (MongoDB Atlas)
- [ ] Release initial version
