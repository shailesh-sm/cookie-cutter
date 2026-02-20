# Feature Reference

This reference documents behavior for every shipped feature.

## 1. Scope and Views

## Scopes
- `cookies`
- `localStorage`
- `sessionStorage`

## View Tabs
- `Current Domain`: available in cookie scope.
- `All Domains`: available in cookie scope only.

Storage scopes are active-origin only and render in current-view list.

## 2. Search and Pagination
- Search runs client-side against in-memory filtered datasets.
- Pagination size is fixed at 10 items/page.
- Pagination controls are rendered above list and stay accessible while scrolling.

## 3. Cookie Features

## List and Card Actions
- Pin/unpin
- Copy name/value/all JSON
- Edit
- Delete

## Validation Rules (save/edit)
- `name` required
- `domain` required for editable tab contexts
- expiration must parse and be future-dated
- URL is derived from domain/path/secure before `chrome.cookies.set`

## Bulk Delete Types
- `filtered`: all filtered cookies
- `session`: filtered cookies with no expiration
- `nonpinned`: filtered cookies excluding pinned

## Safe Destructive Controls
- Dry-run preview modal
- Typed confirmation phrase: `DELETE <targetCount>`
- Snapshot captured before deletion
- Restore replays latest snapshot via `chrome.cookies.set`

## 4. Storage Features

## Storage Bridge
- Side panel sends typed messages to content script:
  - `storage.ping`
  - `storage.getAll`
  - `storage.set`
  - `storage.remove`
  - `storage.clear`
- Bridge fallback injection uses manifest-derived content script path (works in built extension).

## Storage CRUD
- Add/Edit/Delete key in active scope (`localStorage` or `sessionStorage`).
- Key rename executes as remove old key then set new key.

## Storage Search/Sort
- Sort: key ascending
- Search: key or value contains search term

## 5. Import/Export

## Cookie Export Format
Clipboard JSON array:
```json
[
  {
    "name": "session",
    "value": "abc",
    "domain": ".example.com",
    "path": "/",
    "secure": true,
    "httpOnly": true,
    "sameSite": "lax",
    "expirationDate": 1900000000,
    "storeId": "0"
  }
]
```

## Cookie Import Rules
- Input must be array.
- Invalid records are skipped and counted.
- Past expiration values are dropped.

## Storage Export Format
```json
{
  "kind": "cookie-snatcher-storage-export",
  "version": 1,
  "storageArea": "localStorage",
  "origin": "https://example.com",
  "exportedAt": "2026-02-21T00:00:00.000Z",
  "entries": [
    { "key": "theme", "value": "dark" }
  ]
}
```

## Storage Import Accepted Inputs
- Array of entries: `[{"key":"k","value":"v"}]`
- Export object with `entries`

Validation behavior:
- Invalid entries are dropped.
- Duplicate keys use last-write-wins.
- If payload scope differs from current scope, user is prompted before applying.

## 6. Profiles

## Saved Profile Record (stored in localStorage)
- Storage key: `cookieSnatcher.profiles.v1`
- Record kind: `cookie-snatcher-profile`
- Version: `1`
- Contains:
  - profile metadata (`id`, `name`, timestamps)
  - cookies snapshot
  - `localStorage` entries snapshot
  - `sessionStorage` entries snapshot

## Save Behavior
- Profile name required.
- Name match is case-insensitive.
- Existing name can be overwritten after confirmation.

## Diff Behavior
`diffProfileState` computes for cookies/local/session:
- `added`
- `removed`
- `changed`

Summary values are aggregated counts across all 3 sections.

## Profile Export Format (v2)
```json
{
  "kind": "cookie-snatcher-profile-export",
  "version": 2,
  "exportedAt": "2026-02-21T00:00:00.000Z",
  "profile": {
    "id": "profile_...",
    "name": "Staging",
    "createdAt": "...",
    "updatedAt": "...",
    "state": {
      "cookies": [],
      "storage": {
        "localStorage": [],
        "sessionStorage": []
      }
    }
  }
}
```

## Profile Import Compatibility
Supported:
- v2 profile export payload (current)
- v1 wrapped export payload
- v1 direct profile object

On v1 import, payload is migrated to current in-memory shape before save.

## 7. Governance and Privacy

## Policy Checks
Per-cookie warnings for:
- missing Secure
- sensitive cookie missing HttpOnly
- SameSite=None without Secure
- missing SameSite

## Redaction Mode
- Storage key: `cookieSnatcher.redactionEnabled`
- Redacts on-screen values only.
- Copy actions still copy raw value.

## 8. Command Palette

## Trigger
- Button: `Commands`
- Shortcut: `Ctrl+K` / `Cmd+K`

## Command Search
- Search against title and keyword aliases.

## Routing and Guarding
- Commands are routed through app-level routing policy.
- Cookie-only action guard prevents invalid bulk delete outside cookie scope.

## 9. Persistence Keys
- `pinnedCookies`
- `cookieSnatcher.lastDeleteSnapshot`
- `cookieSnatcher.profiles.v1`
- `cookieSnatcher.redactionEnabled`

## 10. Limitations
- Storage operations are origin-scoped to active tab page context.
- Restricted browser pages do not expose full cookie/storage access.
- Import/export currently uses clipboard JSON rather than file system download flow.
