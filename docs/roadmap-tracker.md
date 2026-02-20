# Roadmap Tracker

Use this checklist to track delivery status for each roadmap milestone.

## Milestone 1: Storage Foundation
- [ ] Define side-panel <-> content-script message contract.
- [ ] Implement storage bridge helpers in `app/`.
- [ ] Add tests for message validation and error paths.
- [ ] Add smoke test checklist updates.

## Milestone 2: Storage Explorer Read Path
- [ ] Add storage scope switcher in existing UI shell.
- [ ] Implement localStorage/sessionStorage read and pagination parity.
- [ ] Add search/filter parity for storage views.
- [ ] Add tests for storage view filtering and grouping logic.

## Milestone 3: Storage CRUD + Import/Export
- [ ] Implement create/edit/delete for storage keys.
- [ ] Implement storage import/export with schema validation.
- [ ] Add tests for transform and validation helpers.
- [ ] Verify no regression in cookie CRUD and import/export.

## Milestone 4: Safe Destructive Ops
- [ ] Add bulk delete dry-run summary modal.
- [ ] Add typed confirmation for high-impact actions.
- [ ] Implement snapshot/restore path.
- [ ] Add tests for snapshot creation/apply/rollback.

## Milestone 5: Profiles + Diffs
- [ ] Implement profile model and persistence.
- [ ] Add profile diff engine and UI rendering.
- [ ] Add versioned schema handling for profile import/export.
- [ ] Add tests for diff and schema migration utilities.

## Milestone 6: Governance + Power Features
- [ ] Add policy checks (secure/httpOnly/sameSite).
- [ ] Add masking/redaction mode.
- [ ] Add command palette and shortcut bindings.
- [ ] Add tests for policy evaluation and command routing.

## Continuous Quality Checks
- [ ] `npm run lint`
- [ ] `npm run test`
- [ ] `npm run build`
- [ ] Manual smoke test pass on extension side panel.
