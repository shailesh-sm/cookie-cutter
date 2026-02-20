# User Guide

This guide explains how to use Cookie Snatcher from the Side Panel.

## 1. Open the Extension
1. Open a normal web page (`http://` or `https://`).
2. Click the extension action icon.
3. Side Panel opens with Cookie Snatcher.

Notes:
- Restricted pages like `chrome://*`, `about:*`, and some browser/system pages do not expose storage/cookie operations.
- The extension auto-refreshes data when active tab context changes.

## 2. Understand the Layout
Top to bottom:
1. Search bar with clear button.
2. Global action bar (`Add`, `Import`, `Export`, `Bulk Delete`, `Restore`, `Mask`, `Commands`, `Profiles`).
3. Scope tabs (`Cookies`, `localStorage`, `sessionStorage`).
4. View tabs (`Current Domain`, `All Domains`) for cookie scope.
5. Info bar (context + item count + search result count).
6. Top pagination controls.
7. Result list (cookie cards or storage cards).

## 3. Search and Pagination
- Search updates instantly.
- Cookie scope:
  - Current Domain tab: searches cookie names.
  - All Domains tab: searches name, value, and domain.
- Storage scope: searches storage keys and values.
- Pagination appears at the top of each list and is sticky while scrolling.

## 4. Scope Switching

## Cookies Scope
- Full cookie workflow is enabled:
  - Add/Edit/Delete
  - Import/Export
  - Bulk delete (safe flow)
  - Restore snapshot
  - Pin/unpin cards
- Current Domain and All Domains tabs are available.

## localStorage / sessionStorage Scope
- Storage keys are shown for the active tab origin.
- You can Add/Edit/Delete keys.
- Import/Export works for storage entries.
- All Domains tab is disabled (storage is origin-scoped to active page).

## 5. Cookie Workflows

## Add or Edit Cookie
1. Click `Add` or card `Edit`.
2. Fill name/value/domain/path.
3. Optional expiration, Secure, HttpOnly, SameSite.
4. Save.

Validation highlights:
- Name required.
- Domain required on editable pages.
- Expiration must be valid and in the future.

## Delete Cookie
- Use card `Delete` and confirm.

## Pin Cookie
- Click pin icon on card header.
- Pinned cookies stay prioritized in sorting.

## Copy Actions
Each cookie card supports:
- Copy Name
- Copy Value
- Copy All (JSON)

## 6. Storage Workflows

## Add or Edit Key
1. Switch to `localStorage` or `sessionStorage`.
2. Click `Add` or card `Edit`.
3. Set key/value and save.

Behavior:
- Editing with renamed key removes old key then sets new key.
- Operations target active tab origin + active storage scope.

## Delete Key
- Use card `Delete` and confirm.

## Copy Actions
Each storage card supports:
- Copy Key
- Copy Value
- Copy All (JSON)

## 7. Import and Export

## Import
Click `Import` to open mode-aware modal:
- Cookie scope: cookie JSON array.
- Storage scope: storage entries array or storage export payload object.
- Profile import: from Profiles menu (`Import Profile`).

## Export
From `Export` menu:
- All
- Filtered
- Current Domain (cookie scope)

Export output is copied to clipboard as JSON.

## 8. Safe Bulk Delete and Restore

## Bulk Delete
1. Choose a bulk action (`filtered`, `session`, `non-pinned`).
2. Preview modal shows summary and sample impacted cookies.
3. Type required phrase (`DELETE <count>`).
4. Confirm delete.

## Restore Snapshot
- Click `Restore` to replay latest bulk-delete snapshot.
- You are prompted with snapshot timestamp and item count.

## 9. Profiles and Diffs

## Save Profile
1. Open `Profiles` menu.
2. Click `Save Current Profile`.
3. Enter profile name.

Profile includes:
- Current cookies dataset
- Active tab `localStorage`
- Active tab `sessionStorage`

## Compare Profile
1. `Profiles` -> `Compare Saved Profile`.
2. Select profile in modal.
3. View Added/Removed/Changed summary and detailed entries.

## Profile Import/Export
- `Export Profile`: pick profile by name and copy versioned payload JSON.
- `Import Profile`: paste payload in import modal.
- Legacy v1 profile payloads are migrated automatically.

## 10. Governance Warnings
Cookie cards include policy status:
- `Compliant` or warning count.
- Warning tooltip details for:
  - missing Secure
  - sensitive cookie missing HttpOnly
  - SameSite=None without Secure
  - missing SameSite

## 11. Value Masking
- Click `Mask` to toggle On/Off.
- Display values are redacted on cookie and storage cards.
- Copy actions still copy original value.

## 12. Command Palette
- Open with `Commands` button or `Ctrl+K` / `Cmd+K`.
- Search command and press Enter or click.
- Escape closes palette.

Current commands:
- Add Cookie or Storage Key
- Import Current Scope
- Export Filtered Results
- Bulk Delete Filtered Cookies
- Restore Latest Snapshot
- Save Current Profile
- Compare Saved Profile
- Toggle Value Redaction

## 13. Quick Safety Tips
- Use filtered views before destructive actions.
- Keep masking On while screensharing.
- Save named profiles before risky session changes.
- Use restore immediately after accidental bulk deletes.
