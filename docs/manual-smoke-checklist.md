# Manual Smoke Checklist

Run this checklist before merging roadmap milestone tasks.

## Core Cookie Flows
- [ ] Side panel opens from extension action.
- [ ] Current Domain and All Domains tabs load cookies.
- [ ] Search filters results correctly in both views.
- [ ] Add/Edit/Delete cookie works.
- [ ] Cookie import clipboard flow works with valid and invalid records.
- [ ] Cookie export clipboard flow uses expected cookie JSON shape.
- [ ] Bulk delete actions execute and refresh data.
- [ ] Switching browser tabs refreshes panel data.

## Storage Bridge Foundation (Milestone 1)
- [ ] On a regular HTTPS page, content script responds to storage ping.
- [ ] localStorage read returns keys from active tab origin.
- [ ] sessionStorage read returns keys from active tab origin.
- [ ] Storage bridge handles missing receiver by injection fallback.
- [ ] Restricted pages (`chrome://` etc.) fail with a clear, non-crashing error path.

## Storage CRUD + Import/Export (Milestone 3)
- [ ] localStorage key add/edit/delete works from the side panel.
- [ ] sessionStorage key add/edit/delete works from the side panel.
- [ ] Storage export copies schema-valid payload JSON for current scope.
- [ ] Storage import accepts both `entries[]` arrays and export payload objects.
- [ ] Cross-scope storage import prompts for confirmation and still imports into active scope.

## Safe Destructive Ops (Milestone 4)
- [ ] Bulk delete opens preview modal with impacted-cookie summary.
- [ ] Bulk delete requires typed confirmation phrase before delete button enables.
- [ ] Bulk delete captures snapshot and enables Restore action.
- [ ] Restore action replays latest snapshot and refreshes cookie list.

## Profiles + Diffs (Milestone 5)
- [ ] Saving a profile persists cookies + localStorage + sessionStorage state.
- [ ] Comparing a saved profile renders added/removed/changed summary and list.
- [ ] Exported profile JSON uses versioned schema payload.
- [ ] Importing v2 profile payload restores profile record.
- [ ] Importing legacy v1 profile payload migrates and restores profile record.

## Governance + Power Features (Milestone 6)
- [ ] Cookie cards show policy warnings for secure/httpOnly/sameSite violations.
- [ ] Value masking toggle updates cookie/storage value rendering and keeps copy behavior intact.
- [ ] Command palette opens via `Ctrl+K` / `Cmd+K` and executes routed actions.
- [ ] Command palette blocks cookie-only actions outside cookie scope with clear feedback.

## Build Quality
- [ ] `npm run lint`
- [ ] `npm run test`
- [ ] `npm run build`
