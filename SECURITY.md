# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :--- |
| `main` (Latest) | Yes |

## Architecture & Data Protection

- **Server-Side Secret Isolation:** All sensitive credentials (`GEMINI_API_KEY`, `GEMINI_MODEL`) are loaded strictly inside server-side environment variables (`api/`) and are never bundled into or exposed by the React client.
- **Ephemeral Image Processing:** Uploaded refrigerator images are compressed in-browser and processed in-memory only for ingredient extraction. No user images or personal files are persisted on the server.
- **CORS & Proxy Safety:** External nutrition and recipe lookups (`OpenFoodFacts`, `TheMealDB`) are routed through `/api/nutrition` and `/api/recipes` without storing request payloads.

## Reporting a Vulnerability

If you discover a security issue or exposed credential, please report it privately rather than opening a public issue:

- **GitHub:** Open a private security advisory at `https://github.com/KamalAboueidd/Fridgo/security/advisories/new`
- **Response Time:** Valid reports are reviewed and patched within 48 hours.
