# Cookie Snatcher: Analysis and TypeScript Modernization Plan

## 1. Current Project Analysis

### What this project currently does
This is a Chrome Extension (Manifest V3) that opens a side panel UI for cookie operations.

Current capabilities implemented:
- List cookies for current domain and all domains.
- Search/filter cookies.
- Pin/unpin cookies.
- Add/edit/delete individual cookies.
- Bulk delete (filtered/session/non-pinned).
- Import/export cookies as JSON (copy-to-clipboard based export).

Primary files:
- `manifest.json`
- `background.js`
- `index.html`
- `script.js`
- `styles.css`

## 2. Confirmed Gaps (Current Risks)

### A. Architecture and maintainability gaps
- UI, state, data access, and event handling are tightly coupled in one large file (`script.js`, 1000+ lines).
- No module boundaries, no shared domain model, and no type contracts.
- High change risk: feature additions can easily create regressions.

### B. Type safety and correctness gaps
- No TypeScript, no static analysis, and no strict compile-time checks.
- Unchecked DOM access patterns and broad `any`-like object usage increase runtime error risk.
- Mixed and implicit data shapes in import/save flows.

### C. Product/runtime gaps observed
- Pagination wiring appears incomplete/misaligned:
  - `script.js` expects controls like `current-prev-page`, `all-prev-page`, etc.
  - `index.html` currently only includes empty pagination containers.
  - ID mismatch risk for `all-domains-pagination` vs generated lookup pattern.
- Manifest description claims localStorage/sessionStorage management, but the current UI/logic is cookie-focused.
- Some permissions seem broader than current runtime use.

### D. Tooling and quality gaps
- No package management/build pipeline.
- No linter, formatter, or typecheck commands.
- No meaningful automated tests (`script.test.js` is empty).
- No CI quality gates.
- No contributor onboarding docs (how to run, build, test, release).

### E. Extension security/robustness gaps
- External CDN dependency in extension HTML (`font-awesome` link).
- Input validation for import payloads is basic and not schema-enforced.
- Limited centralized error handling/reporting strategy.

## 3. Target State

A TypeScript-first extension with strict safety and predictable architecture:

- Strict TypeScript (`"strict": true` + additional strict flags).
- Modular source layout with clear domain boundaries.
- Explicit typed wrappers around Chrome APIs.
- Deterministic build pipeline for MV3.
- Lint + format + typecheck + unit/integration tests.
- CI pipeline enforcing quality gates before merge.
- Clear docs so new contributors can onboard quickly.

## 4. Proposed Technical Stack

- Language: TypeScript (strict mode).
- Build: Vite + Chrome extension plugin (MV3-friendly).
- Lint: ESLint (TypeScript + import rules + promise safety).
- Format: Prettier.
- Tests:
  - Unit: Vitest + jsdom.
  - E2E smoke: Playwright (extension load + core workflows).
- Validation: Zod for import payload schemas and runtime guards.
- Git quality gates: Husky + lint-staged.
- CI: GitHub Actions (`lint`, `typecheck`, `test`, `build`).

## 5. Migration Plan (Phased)

### Phase 0: Baseline and quick correctness fixes (high ROI)
Deliverables:
- Freeze current behavior with a short manual test checklist.
- Fix pagination DOM contract (controls + IDs + rendering path).
- Align manifest description/permissions with implemented features.
- Replace remote icon dependency with local assets or inline SVG.

Exit criteria:
- Core flows work manually (open panel, search, add/edit/delete, import/export).
- No obvious runtime errors on panel load.

### Phase 1: Tooling foundation
Deliverables:
- Initialize Node project (`package.json`) and choose package manager.
- Add Vite build for MV3 extension output.
- Add TypeScript config files:
  - `tsconfig.json`
  - `tsconfig.build.json`
- Add scripts:
  - `dev`, `build`, `typecheck`, `lint`, `format`, `test`
- Add ESLint + Prettier config.

Exit criteria:
- `build`, `typecheck`, and `lint` run locally with stable output.

### Phase 2: Codebase restructuring before full conversion
Deliverables:
- Create `src/` layout:
  - `src/background/`
  - `src/sidepanel/`
  - `src/domain/`
  - `src/services/`
  - `src/utils/`
  - `src/types/`
- Split monolith into modules:
  - cookie repository/service
  - domain parsing utilities
  - UI renderers/components
  - event/controller layer

Exit criteria:
- Existing behavior preserved with smaller, testable modules.

### Phase 3: TypeScript migration (strict)
Deliverables:
- Convert `background.js` and side panel code to `.ts`.
- Add explicit types for:
  - app state
  - cookie DTOs/view models
  - import/export payloads
  - UI action/event contracts
- Add typed Chrome API wrappers and normalize error handling.
- Enable strict flags:
  - `noUncheckedIndexedAccess`
  - `exactOptionalPropertyTypes`
  - `noImplicitOverride`
  - `noFallthroughCasesInSwitch`

Exit criteria:
- `typecheck` passes with zero `any` leaks in app code.

### Phase 4: Test coverage and reliability hardening
Deliverables:
- Unit tests for:
  - filtering/sorting/grouping
  - URL derivation
  - import validation/transforms
- Integration tests for side panel render + critical actions.
- E2E smoke tests for extension startup and key workflows.

Exit criteria:
- Test suite covers critical flows and blocks regressions.

### Phase 5: Developer experience and extensibility
Deliverables:
- Add `README.md` with setup/dev/build/test/release workflows.
- Add architecture doc (`docs/architecture.md`) and coding conventions.
- Add CI pipeline and branch protections.
- Optional: changesets/release automation for versioning.

Exit criteria:
- New contributors can clone, run, and ship safely without tribal knowledge.

## 6. Suggested Initial Backlog (Post-Migration Value)

- Implement actual localStorage/sessionStorage inspection/management (or remove claim from product copy).
- Add safer bulk delete UX (preview + typed confirmation + optional undo strategy).
- Add schema-based import validation with detailed error reports.
- Add accessibility pass (keyboard nav, ARIA, focus trapping for modals).
- Add performance optimizations for large cookie sets (memoized selectors/virtualized rendering if needed).

## 7. Definition of Done for “TypeScript + Robust Tooling”

The repo is considered complete for this initiative when all of the following are true:
- TypeScript strict mode enabled and passing.
- Modular architecture in `src/` with clear boundaries.
- Build pipeline outputs a working MV3 extension.
- Commands succeed consistently:
  - `npm run lint`
  - `npm run typecheck`
  - `npm run test`
  - `npm run build`
- CI enforces all checks on pull requests.
- Documentation is sufficient for a new contributor to get productive quickly.

## 8. Recommended Execution Order

1. Phase 0 quick fixes.
2. Phase 1 tooling scaffold.
3. Phase 2 modularization.
4. Phase 3 TypeScript strict migration.
5. Phase 4 testing hardening.
6. Phase 5 docs + CI polish.

This order minimizes regression risk and avoids a high-risk “big bang” rewrite.
