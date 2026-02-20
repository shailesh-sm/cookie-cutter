# Cookie Snatcher: Existing Capacity and Feature Opportunities

## 1. Current Capacity (As Implemented)

This extension currently has a strong cookie-management core and can support day-to-day debugging, QA, and operations workflows.

### Core operational capacity
- Side panel UI for cookie visibility without leaving the current tab.
- Current-domain and all-domain views.
- Search and filtering across cookie datasets.
- Pagination for large cookie sets.
- Per-cookie actions:
  - copy name/value/JSON
  - edit
  - delete
  - pin/unpin
- Bulk operations:
  - delete filtered
  - delete session cookies
  - delete non-pinned cookies
- Import/export flows via JSON (clipboard-based export).
- Add cookie workflow with secure/httpOnly/sameSite/expiration support.

### Reliability and developer capacity
- Modular app-layer architecture (`app/`) behind the existing UI.
- MV3 extension build pipeline via Vite + CRX plugin.
- Lint, typecheck, unit tests, and production build scripts.
- Automatic side-panel refresh on active-tab/page-change events.

## 2. Current Functional Limits

### Product limits
- Scope is cookie-only today (no localStorage/sessionStorage panel yet).
- Export is clipboard-based; no file download workflow currently enabled.
- No server/cloud sync for teams.
- No undo/rollback snapshots for destructive bulk operations.

### Platform limits (Chrome API)
- Cookie access depends on granted host permissions.
- Some browser/system domains cannot be managed like normal web origins.
- HttpOnly values are visible to extension APIs, but still subject to browser and policy constraints.

## 3. High-Value Features We Can Add Next

## A. Storage Expansion (high user value)
- Add localStorage/sessionStorage inspector and editor per active tab.
- Unified “Storage Explorer” with tabs for:
  - Cookies
  - localStorage
  - sessionStorage
- Bulk import/export across all storage types.

## B. Safer Operations (high trust value)
- Dry-run mode for bulk delete (preview exact impact before execute).
- Typed confirmation UX (require domain/count confirmation text).
- Snapshot + restore for cookies before destructive operations.
- “Undo last bulk action” where technically feasible.

## C. Team and environment workflows (high leverage)
- Named profiles per environment (`local`, `staging`, `prod`).
- Profile diff viewer (compare cookie sets between profiles).
- Shareable import bundles (with metadata, versioning, checksums).
- Optional encryption for sensitive value export payloads.

## D. Power-user automation (high extensibility)
- Rule engine:
  - auto-pin cookies by name/domain regex
  - auto-clean stale session cookies
  - policy checks (secure/httpOnly/sameSite requirements)
- Action macros:
  - “login bootstrap” sequence
  - “test reset” sequence
- Keyboard command palette for fast operations.

## E. Security and compliance posture (critical for adoption)
- Secret masking mode (hide values unless explicitly revealed).
- Redaction templates for safe sharing.
- Audit log (local history of mutation actions).
- Optional policy pack for SOC2/internal standards (warning badges).

## F. Usability and quality polish
- Domain grouping and collapsing with sticky section headers.
- Advanced filters (by expiration, secure flag, sameSite, storeId).
- Accessibility upgrades (focus trap, keyboard-first flows, ARIA coverage).
- Large dataset rendering optimization for very high cookie counts.

## 4. Recommended Delivery Roadmap

### Phase 1: Close product-confidence gaps
- Add localStorage/sessionStorage support.
- Add bulk-delete dry run and typed confirmation.
- Add file export/download option.

### Phase 2: Improve team workflows
- Add environment profiles.
- Add import/export schema versioning and validation reports.
- Add snapshot/restore capability.

### Phase 3: Differentiate for power users
- Add policy engine and automation macros.
- Add command palette and shortcut-driven operations.
- Add optional encrypted payload support.

## 5. Practical Capacity Outlook

With the current architecture, this extension can scale from a solo developer tool to a team-grade storage operations utility. The modular app-layer base is suitable for extending into multi-storage management, safer destructive workflows, and reusable automation features without a rewrite.
