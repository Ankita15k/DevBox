# DevBox Contributor Implementation Plan

This document translates [docs/SRS.md](./docs/SRS.md), [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md), and [docs/API_SPEC.md](./docs/API_SPEC.md) into a concrete, contributor-ready implementation plan. All frontend pages and backend APIs are predefined—contributors only build modular tools inside the established structure.

---

## 1. Access & Execution Model

Per [docs/SRS.md](./docs/SRS.md) (FR-02, FR-04, FR-05, FR-07, §4.2):

| Access Tier | `isPublic` | Who Can Use It | When to Use This Tier |
| :--- | :--- | :--- | :--- |
| **Public** | `true` | Guests & Registered Users | Stateless, client-side utilities (formatting, encoding, hashing, calculators, generators, validators). No login required. |
| **Public (Auth for Save / Proxy)** | `true` (core) / `false` (save) | Guests for local run; Registered Users for saving, sharing, or backend proxy | Tools that run locally in the browser, but need authentication to save history/collections or use a rate-limited backend proxy (e.g., CORS/SSRF-protected HTTP requests). |
| **Auth Required** | `false` | Registered Users (`user`, `contributor`, `moderator`, `admin`) | Tools that allocate persistent server-side resources, store user data in MongoDB, or require rate-limited backend endpoints (e.g., URL Shortener, Webhook Tester). |

---

## 2. Currently Implemented Tools (11 / 145+)

These 11 MVP utilities from SRS FR-03 are already implemented under `frontend/src/tools/<tool-id>/index.jsx` and registered in `frontend/src/tools/registry.js` and `backend/src/data/tools.seed.js`:

1. **JSON Formatter** (`json-formatter`) — Public
2. **Regex Tester** (`regex-tester`) — Public
3. **JWT Decoder** (`jwt-decoder`) — Public
4. **Markdown Previewer** (`markdown-previewer`) — Public
5. **Color Palette Generator** (`color-palette-generator`) — Public
6. **Base64 Encoder** (`base64-encoder`) — Public
7. **UUID Generator** (`uuid-generator`) — Public
8. **CSS Shadow Generator** (`css-shadow-generator`) — Public
9. **URL Parser** (`url-parser`) — Public
10. **Hash Generator** (`hash-generator`) — Public
11. **ROT13 Encoder/Decoder** (`rot13-encoder-decoder`) — Public

---

## 3. Full Tool Catalog & Implementation Backlog

### Category 1: Text & String Utilities

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| Text Case Converter | Public | Client-side | Planned |
| Word & Character Counter | Public | Client-side | Planned |
| Lorem Ipsum Generator | Public | Client-side | Planned |
| Text Reverser | Public | Client-side | Planned |
| Duplicate Line Remover | Public | Client-side | Planned |
| Text Sorter | Public | Client-side | Planned |
| Find & Replace | Public | Client-side | Planned |
| String Escape/Unescape | Public | Client-side | Planned |
| Slug Generator | Public | Client-side | Planned |
| Text Diff Checker | Public | Client-side | Planned |

### Category 2: JSON & Data Tools

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| JSON Formatter | Public | Client-side | Implemented |
| JSON Validator | Public | Client-side | Planned |
| JSON Minifier | Public | Client-side | Implemented (in JSON Formatter) |
| JSON Viewer | Public | Client-side | Planned |
| JSON to CSV Converter | Public | Client-side | Planned |
| CSV to JSON Converter | Public | Client-side | Planned |
| XML Formatter | Public | Client-side | Planned |
| XML to JSON Converter | Public | Client-side | Planned |
| YAML Formatter | Public | Client-side | Planned |
| YAML to JSON Converter *(Bonus)* | Public | Client-side | Planned |
| JSON Schema Validator | Public | Client-side | Planned |

### Category 3: JavaScript & Programming Tools

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| JavaScript Formatter | Public | Client-side | Planned |
| JavaScript Minifier | Public | Client-side | Planned |
| HTML Formatter | Public | Client-side | Planned |
| CSS Formatter | Public | Client-side | Planned |
| SQL Formatter | Public | Client-side | Planned |
| Code Minifier | Public | Client-side | Planned |
| Code Beautifier | Public | Client-side | Planned |
| Syntax Highlighter | Public | Client-side | Planned |
| Markdown to HTML Converter | Public | Client-side | Planned |
| Online Code Playground | Public (Auth for Save/Share) | Client-side (sandboxed) + Optional Backend | Planned |

### Category 4: Encoding & Decoding Tools

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| Base64 Encoder/Decoder | Public | Client-side | Implemented |
| URL Encoder/Decoder | Public | Client-side | Planned |
| HTML Entity Encoder/Decoder | Public | Client-side | Planned |
| Unicode Converter | Public | Client-side | Planned |
| JWT Decoder | Public | Client-side | Implemented |
| Hex to Text Converter | Public | Client-side | Planned |
| Binary to Text Converter | Public | Client-side | Planned |
| ASCII Converter | Public | Client-side | Planned |
| ROT13 Encoder/Decoder | Public | Client-side | Implemented |
| QR Code Encoder/Decoder | Public | Client-side | Planned |

### Category 5: Security & Cryptography Tools

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| MD5 Hash Generator | Public | Client-side | Planned |
| SHA-256 Hash Generator | Public | Client-side | Implemented (in Hash Generator) |
| SHA-512 Hash Generator | Public | Client-side | Planned |
| Password Generator | Public | Client-side (`crypto.getRandomValues`) | Planned |
| Password Strength Checker | Public | Client-side (never transmit passwords) | Planned |
| UUID Generator | Public | Client-side | Implemented |
| HMAC Generator | Public | Client-side (Web Crypto API) | Planned |
| bcrypt Hash Generator/Verifier | Public | Client-side (or rate-limited backend) | Planned |
| Random Token Generator | Public | Client-side (`crypto.getRandomValues`) | Planned |
| JWT Inspector | Public | Client-side | Planned |

### Category 6: Regex & Validation Tools

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| Regex Tester | Public | Client-side | Implemented |
| Regex Pattern Generator | Public | Client-side | Planned |
| Email Validator | Public | Client-side | Planned |
| URL Validator | Public | Client-side | Planned |
| Phone Number Validator | Public | Client-side | Planned |
| IP Address Validator | Public | Client-side | Planned |
| Credit Card Number Validator *(format/Luhn checksum only)* | Public | Client-side (no storage/transmission) | Planned |
| Password Pattern Tester | Public | Client-side | Planned |
| Date Validator | Public | Client-side | Planned |
| UUID / ULID Validator *(Bonus)* | Public | Client-side | Planned |

### Category 7: CSS & Design Tools

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| CSS Gradient Generator | Public | Client-side | Planned |
| Box Shadow Generator | Public | Client-side | Implemented (`css-shadow-generator`) |
| Border Radius Generator | Public | Client-side | Planned |
| Flexbox Playground | Public | Client-side | Planned |
| CSS Grid Generator | Public | Client-side | Planned |
| CSS Animation Generator | Public | Client-side | Planned |
| Glassmorphism Generator | Public | Client-side | Planned |
| Neumorphism Generator | Public | Client-side | Planned |
| CSS Transform Generator | Public | Client-side | Planned |
| CSS Unit Converter | Public | Client-side | Planned |

### Category 8: Color Utilities

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| Color Picker | Public | Client-side | Planned |
| Color Palette Generator | Public | Client-side | Implemented |
| HEX to RGB Converter | Public | Client-side | Planned |
| RGB to HEX Converter | Public | Client-side | Planned |
| HEX to HSL Converter | Public | Client-side | Planned |
| Contrast Checker (WCAG) | Public | Client-side | Planned |
| Complementary Color Generator | Public | Client-side | Planned |
| Gradient Color Palette | Public | Client-side | Planned |
| Random Color Generator | Public | Client-side | Planned |
| Color Blindness Simulator | Public | Client-side | Planned |

### Category 9: Image Utilities

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| Image Compressor | Public | Client-side (Canvas / Browser) | Planned |
| Image Resizer | Public | Client-side (Canvas) | Planned |
| Image Cropper | Public | Client-side (Canvas) | Planned |
| Image Format Converter | Public | Client-side (Canvas) | Planned |
| Image to Base64 Converter | Public | Client-side (`FileReader`) | Planned |
| Base64 to Image Converter | Public | Client-side | Planned |
| Image Metadata Viewer (EXIF) | Public | Client-side | Planned |
| Favicon Generator | Public | Client-side (Canvas) | Planned |
| SVG Optimizer | Public | Client-side | Planned |
| QR Code Image Generator | Public | Client-side | Planned |

### Category 10: Date & Time Utilities

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| Unix Timestamp Converter | Public | Client-side | Planned |
| Timestamp to Date Converter | Public | Client-side | Planned |
| Date Difference Calculator | Public | Client-side | Planned |
| Timezone Converter | Public | Client-side (`Intl.DateTimeFormat`) | Planned |
| Age Calculator | Public | Client-side | Planned |
| Countdown Generator | Public (Auth for Shareable Link) | Client-side + Optional Backend | Planned |
| Cron Expression Generator | Public | Client-side | Planned |
| Date Formatter | Public | Client-side | Planned |
| Time Duration Calculator | Public | Client-side | Planned |

### Category 11: Web & URL Utilities

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| URL Parser | Public | Client-side | Implemented |
| **URL Shortener** | **Auth Required** (create/manage); Public (redirect) | **Backend API + MongoDB** | Planned |
| Query Parameter Parser | Public | Client-side | Planned |
| HTTP Status Code Reference | Public | Client-side | Planned |
| User-Agent Parser | Public | Client-side | Planned |
| Meta Tag Generator | Public | Client-side | Planned |
| Open Graph Preview Generator | Public | Client-side | Planned |
| Robots.txt Generator | Public | Client-side | Planned |
| Sitemap Generator | Public | Client-side | Planned |
| **Website Color Extractor** | **Auth Required** (or rate-limited backend fetch) | **Backend API (SSRF-protected)** | Planned |

### Category 12: Developer & API Utilities

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| **API Testing Playground** | Public (CORS-allowed) / **Auth Required** (proxy & saved collections) | Client-side + Backend Proxy | Planned |
| **HTTP Request Builder** | Public / **Auth Required** (save requests) | Client-side + Backend Proxy | Planned |
| API Response Formatter | Public | Client-side | Planned |
| cURL Converter | Public | Client-side | Planned |
| JSON Response Viewer | Public | Client-side | Planned |
| **Webhook Tester** | **Auth Required** | **Backend API + MongoDB** | Planned |
| JWT Generator | Public | Client-side (test secrets only) | Planned |
| REST API Documentation Viewer | Public | Client-side (OpenAPI/Swagger) | Planned |
| GraphQL Query Formatter | Public | Client-side | Planned |
| **HTTP Header Inspector** | **Auth Required** (server-side target fetch) / Public (paste raw headers) | Client-side / Backend Proxy | Planned |

### Category 13: Mathematics & Conversion Tools

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| Percentage Calculator | Public | Client-side | Planned |
| Binary Calculator | Public | Client-side | Planned |
| Decimal to Binary Converter | Public | Client-side | Planned |
| Binary to Hex Converter | Public | Client-side | Planned |
| Unit Converter | Public | Client-side | Planned |
| Number Base Converter | Public | Client-side | Planned |
| Byte Size Converter | Public | Client-side | Planned |
| Data Storage Converter | Public | Client-side | Planned |
| Scientific Calculator | Public | Client-side | Planned |

### Category 14: Database & SQL Utilities

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| SQL Query Formatter | Public | Client-side | Planned |
| SQL Query Minifier | Public | Client-side | Planned |
| SQL Query Validator | Public | Client-side | Planned |
| SQL to JSON Converter | Public | Client-side | Planned |
| Database Schema Visualizer | Public (Auth for Save/Share) | Client-side + Optional Backend | Planned |
| ER Diagram Generator | Public (Auth for Save/Share) | Client-side + Optional Backend | Planned |
| MongoDB Query Formatter | Public | Client-side | Planned |
| SQL Insert Statement Generator | Public | Client-side | Planned |
| SQL Query Playground | Public (in-browser SQLite/WASM) / **Auth Required** (save) | Client-side | Planned |

### Category 15: Markdown & Documentation Tools

| Tool | Access | Execution | Status |
| :--- | :--- | :--- | :--- |
| Markdown Editor | Public (Auth for Save) | Client-side | Planned |
| Markdown Previewer | Public | Client-side | Implemented |
| Markdown Table Generator | Public | Client-side | Planned |
| Markdown to HTML Converter | Public | Client-side | Planned |
| HTML to Markdown Converter | Public | Client-side | Planned |
| README Generator | Public | Client-side | Planned |
| Changelog Generator | Public | Client-side | Planned |
| Mermaid Diagram Editor | Public (Auth for Save/Share) | Client-side | Planned |
| Documentation Template Generator | Public | Client-side | Planned |

---

## 4. How Contributors Should Implement a Tool

1. **Claim or Propose an Issue:** Comment on an open issue or submit [.github/ISSUE_TEMPLATE/new_tool_proposal.yml](./.github/ISSUE_TEMPLATE/new_tool_proposal.yml) and wait for assignment.
2. **Create a Self-Contained Tool Directory:**
   Create `frontend/src/tools/<tool-id>/index.jsx` exporting the React component and metadata matching `DevBoxTool` in [packages/tool-contracts/src/index.js](./packages/tool-contracts/src/index.js):
   - `id` (kebab-case, unique)
   - `name`, `description`, `category`, `tags`
   - `path` (`/tools/<tool-id>`)
   - `icon`, `component`, `isPublic`, `status`
3. **Register the Tool:**
   - Add the import to [frontend/src/tools/registry.js](./frontend/src/tools/registry.js).
   - Add matching metadata to [backend/src/data/tools.seed.js](./backend/src/data/tools.seed.js).
4. **Backend Endpoints (only for Auth-Required / Server-Side tools):**
   - Add route/model under `backend/src/routes/` and `backend/src/models/`, protected by `requireAuth` ([backend/src/middleware/auth.middleware.js](./backend/src/middleware/auth.middleware.js)).
   - Validate all inputs and enforce rate limiting & SSRF checks for any URL-fetching tools.
5. **Security & Privacy Rules:**
   - Never transmit sensitive user inputs (e.g., passwords, JWTs, Luhn credit card checks) to a backend for client-side tools.
   - Never commit `.env` files or secrets.
6. **Test & Verify Before Opening a PR:**
   - Add unit/existence tests under `frontend/tests/` (and `backend/tests/` if backend routes were added).
   - Verify light mode, dark mode, and mobile/desktop responsiveness.
   - Run `npm test` and `npm run build` from the repository root.
