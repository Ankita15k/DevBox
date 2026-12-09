# Security Policy

## Supported Versions

DevBox is currently in active initial development. Security updates will be applied to the `main` branch as the project progresses toward its first release.

## Reporting a Vulnerability

If you discover a security vulnerability in DevBox, please **do not** open a public GitHub issue.

Instead, report it responsibly:

1. Use [GitHub Private Vulnerability Reporting](https://github.com/Ankita15k/DevBox/security/advisories/new) on this repository, or
2. Contact the project maintainers directly through GitHub.

When reporting a vulnerability, please include:
- A clear description of the issue and its potential impact.
- Steps to reproduce the vulnerability or a proof-of-concept.
- Affected files, endpoints, or components (if known).

## Security Practices for Contributors

- Never commit `.env` files, API keys, database credentials, JWT secrets, or other sensitive data.
- Validate and sanitize all inputs on both frontend and backend.
- Follow the security requirements outlined in [docs/SRS.md](./docs/SRS.md).
