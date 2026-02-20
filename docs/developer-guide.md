# Developer Guide

This guide covers architecture, module responsibilities, build/test flow, and contribution standards.

## 1. Tech Stack
- Chrome Extension Manifest V3
- Vite + `@crxjs/vite-plugin`
- Side panel UI in modular JavaScript (`script.js` + `app/*` helpers)
- Strict TS tooling for config/typecheck paths
- Vitest (`jsdom`) for app-layer unit tests

## 2. Build and Run

Install:
```bash
npm install
```

Development:
```bash
npm run dev
```

Quality gates:
```bash
npm run lint
npm run test
npm run build
```

Load extension from `dist` in `chrome://extensions`.

## 3. Extension Runtime Architecture

## Background Worker
File: `background.js`
- Handles extension action click.
- Opens side panel for active tab via `chrome.sidePanel.open`.

## Side Panel App
Files: `index.html`, `styles.css`, `script.js`
- Renders complete UI shell.
- Owns app state (scope, search, pages, modal state, profile snapshot state).
- Calls app-layer modules for data transforms, validation, contracts, and routing.

## Content Script
File: `content-script.js`
- Handles storage bridge message contract.
- Performs page-context storage operations (`localStorage`, `sessionStorage`).

## 4. Module Map (`app/`)

## Browser/Domain Utilities
- `chrome-api.js`: active tab query + cookie retrieval
- `domain-context.js`: domain parsing and editability rules
- `tab-refresh.js`: listeners for active context refresh

## Cookie Domain
- `cookie-data.js`: filtering, grouping, sorting, URL derivation, date parsing
- `cookie-transfer.js`: import planning and export shaping
- `pinned-cookies-store.js`: local persistence for pin state

## Storage Domain
- `storage-contract.js`: sidepanel/content-script message schema
- `storage-bridge.js`: message transport + fallback injection
- `storage-view.js`: normalize/filter/sort/group storage entries
- `storage-mutation.js`: safe set/remove operation plan for storage key edits
- `storage-transfer.js`: storage import/export payload validation and shaping

## Safe Ops Domain
- `bulk-delete-plan.js`: dry-run summaries and typed confirm phrase
- `delete-snapshot.js`: snapshot creation/load/save/restore operation planning

## Profiles Domain
- `profile-store.js`: profile record schema + persistence operations
- `profile-diff.js`: profile/current-state diff engine
- `profile-schema.js`: versioned import/export schema + migration handling

## Governance/Power Features
- `policy-checks.js`: cookie policy evaluation
- `redaction.js`: masked display behavior + persistence
- `command-palette.js`: command registry and search
- `command-routing.js`: command routing/guard policy

## Shared Utility
- `pagination.js`: total page and page slicing helpers

## 5. Data Flow Examples

## Storage Read Flow
1. Side panel selects storage scope.
2. `ensureStorageBridgeReady(tabId)` verifies message listener.
3. If ping fails, bridge injects manifest-resolved content script path.
4. `getStorageEntries` returns `{ origin, storageArea, items }`.
5. `normalizeStorageEntries` + filter/sort + paginated render.

## Bulk Delete Flow
1. User selects bulk delete type.
2. `createBulkDeletePlan` generates dry-run target set.
3. Modal displays summary and preview list.
4. Typed phrase required (`DELETE <count>`).
5. Snapshot captured (`createDeleteSnapshot`) before mutation.
6. Cookies removed via `chrome.cookies.remove`.
7. Restore can replay latest snapshot.

## Profile Export/Import Flow
- Export: profile record -> `createProfileExportPayload` (v2 schema)
- Import: `parseProfileImportPayload` -> (optionally migrate v1) -> upsert profile record

## 6. Persisted Keys
- `pinnedCookies`
- `cookieSnatcher.lastDeleteSnapshot`
- `cookieSnatcher.profiles.v1`
- `cookieSnatcher.redactionEnabled`

## 7. Testing Strategy
- Test location: `app/**/*.test.js`
- Focus: pure logic and transformation behavior
- Covered areas:
  - contracts/bridges
  - parsing/validation
  - mutation planning
  - safe-delete flow planning
  - profile diff/schema migration
  - governance checks
  - command routing

## 8. Design System Rules
- Tokens source: `design-system/tokens.css`
- Contracts: `design-system/component-contracts.md`
- Process: `docs/design-system.md`

Rules:
1. Add tokens first before adding new visual constants.
2. Keep existing visual language stable unless explicit redesign is intended.

## 9. Contribution Checklist
1. Keep logic in `app/` modules whenever possible.
2. Add or update tests for behavior changes.
3. Run lint/test/build.
4. Update docs when user-visible behavior or schemas change.
5. Validate extension manually with `docs/manual-smoke-checklist.md`.

## 10. Known Architecture Notes
- UI is currently vanilla modular JavaScript in side panel runtime.
- React dependencies exist in package setup, but current shipped panel UI is not React-rendered.
- TypeScript modernization is tracked separately in `docs/typescript-modernization-plan.md`.
