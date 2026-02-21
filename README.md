# Cookie Snatcher

Cookie Snatcher is a Chrome Extension (Manifest V3) that opens in the Side Panel and lets you inspect and manage:
- Cookies
- `localStorage`
- `sessionStorage`

It is designed for day-to-day debugging and environment management with safety features (dry-run delete, typed confirmation, snapshots), profile workflows, and keyboard-driven actions.

## Core Capabilities
- Cookie explorer with current-domain and all-domain views
- Storage explorer for active-tab origin (`localStorage` and `sessionStorage`)
- Search and pagination across cookie/storage datasets
- Add, edit, delete, and import/export for cookies and storage keys
- Safe bulk delete flow with preview, typed confirmation, and snapshot restore
- Saved profiles with compare (diff) and versioned import/export schema
- Governance checks for cookie policy hygiene (Secure/HttpOnly/SameSite)
- Value masking mode for on-screen redaction
- Command palette with `Ctrl+K` / `Cmd+K`

## Quick Start

### Prerequisites
- Node.js 18+
- npm
- Chrome 114+

### Install and Build
```bash
npm install
npm run build
```

### Load in Chrome
1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Click **Load unpacked**.
4. Select the `dist` directory.

### Use
1. Open any regular `http://` or `https://` page.
2. Click the extension icon.
3. The Side Panel opens with Cookie Snatcher.

## Development Commands
```bash
npm run dev
npm run lint
npm run test
npm run build
```

## Documentation Map
- User guide: `docs/user-guide.md`
- Feature reference (all features + payload formats): `docs/feature-reference.md`
- Developer guide (architecture, module map, extension flows): `docs/developer-guide.md`
- Troubleshooting: `docs/troubleshooting.md`
- UI overhaul design spec: `docs/ui-overhaul-design-spec.md`
- UI overhaul wireframe brief: `docs/ui-overhaul-wireframe-brief.md`
- Documentation index: `docs/README.md`
- Design system process: `docs/design-system.md`
- Manual QA checklist: `docs/manual-smoke-checklist.md`

## Current Quality Status
- Unit tests cover all core app-layer domains (storage bridge/contracts, import/export parsing, destructive ops, profile diff/schema, policy checks, command routing, redaction).
- Build, lint, and tests are expected to pass before merge.

## Notes
- UI currently runs as modular JavaScript with `@ts-check`-style typed discipline in app modules.
- TypeScript strictness is configured for TS files in repo tooling; a full TS migration plan is tracked in `docs/typescript-modernization-plan.md`.
