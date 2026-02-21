# Cookie Snatcher UI Overhaul Wireframe Brief

## 1. Brief Goal
This document translates the product/design spec into a wireframing package designers can directly execute.

Primary outcomes:
- Define exact screens/frames to produce
- Define required components and states
- Preserve current functionality while improving clarity and elegance
- Reduce redesign ambiguity during Figma execution

Companion spec:
- `docs/ui-overhaul-design-spec.md`

## 2. Product Scope for Wireframes
Include all currently shipped behaviors:
- Cookie explorer (current domain + all domains)
- Storage explorer (`localStorage`, `sessionStorage`)
- Search and top pagination
- Cookie and storage CRUD
- Import/export (cookies/storage/profiles)
- Bulk delete safety flow (preview + typed confirm)
- Snapshot restore
- Profiles (save/compare/import/export)
- Governance warnings
- Redaction mode
- Command palette

## 3. Frame Strategy

## 3.1 Target Canvas Setup
Use two side-panel widths to test resilience:
- `Narrow`: 360 px width
- `Comfort`: 420 px width

Recommended frame height for design working area:
- 900 px (scrollable content represented via overflow notes)

Create each key screen in both widths.

## 3.2 Naming Convention
Use this exact frame naming schema:
- `CS / <Area> / <Screen> / <State> / <Width>`

Examples:
- `CS / Core / Cookies Current / Default / 420`
- `CS / Modal / Bulk Delete Preview / Confirm Disabled / 360`

## 4. Required Wireframe Pack

## 4.1 Core Shell Frames
1. `CS / Core / App Shell / Loading / 420`
2. `CS / Core / App Shell / Empty / 420`
3. `CS / Core / App Shell / Error / 420`
4. `CS / Core / App Shell / Default / 360`

Must show:
- Header
- Search
- Action toolbar
- Scope tabs
- Info bar
- Sticky top pagination
- Result list region

## 4.2 Cookie Scope Frames
1. `CS / Core / Cookies Current / Default / 420`
2. `CS / Core / Cookies Current / Search Active / 420`
3. `CS / Core / Cookies Current / No Results / 420`
4. `CS / Core / Cookies Current / Policy Warnings Visible / 420`
5. `CS / Core / Cookies All Domains / Grouped / 420`
6. `CS / Core / Cookies All Domains / Dense / 360`

Must include:
- Pin state
- Cookie actions
- Policy status chip
- Mask on/off visual difference

## 4.3 Storage Scope Frames
1. `CS / Core / localStorage / Default / 420`
2. `CS / Core / localStorage / Search Active / 420`
3. `CS / Core / localStorage / Empty / 420`
4. `CS / Core / sessionStorage / Default / 420`
5. `CS / Core / Storage / Restricted Page Message / 420`

Must include:
- Disabled all-domains behavior
- Storage card actions
- Scope-aware info bar title

## 4.4 Modal Frames

## Cookie Modal
1. `CS / Modal / Cookie Form / Add / 420`
2. `CS / Modal / Cookie Form / Edit / 420`
3. `CS / Modal / Cookie Form / Validation Error / 420`

## Storage Modal
4. `CS / Modal / Storage Form / Add / 420`
5. `CS / Modal / Storage Form / Edit Rename / 420`
6. `CS / Modal / Storage Form / Validation Error / 420`

## Import Modal
7. `CS / Modal / Import / Cookie Mode / 420`
8. `CS / Modal / Import / Storage Mode / 420`
9. `CS / Modal / Import / Profile Mode / 420`
10. `CS / Modal / Import / Invalid Payload / 420`

## Bulk Delete Modal
11. `CS / Modal / Bulk Delete Preview / Confirm Disabled / 420`
12. `CS / Modal / Bulk Delete Preview / Confirm Ready / 420`
13. `CS / Modal / Bulk Delete Preview / Execution Error / 420`

## Profile Diff Modal
14. `CS / Modal / Profile Diff / Summary + List / 420`
15. `CS / Modal / Profile Diff / No Saved Profiles / 420`

## Command Palette Modal
16. `CS / Modal / Command Palette / Default / 420`
17. `CS / Modal / Command Palette / Filtered Results / 420`
18. `CS / Modal / Command Palette / No Match / 420`
19. `CS / Modal / Command Palette / Blocked Action Message / 420`

## 4.5 Overlay/Transient States (Storyboard Frames)
1. `CS / System / Toast / Success / 420`
2. `CS / System / Toast / Error / 420`
3. `CS / System / Confirmation / Restore Snapshot / 420`

## 5. User Flow Storyboards to Design
Create linear flow strips for these scenarios:

## Flow A: Rapid Cookie Retrieval
- Open panel -> search cookie -> copy value

## Flow B: Storage Key Update
- Switch scope -> edit key -> save -> success feedback

## Flow C: Safe Bulk Delete + Restore
- Filter -> open preview -> type phrase -> delete -> restore

## Flow D: Profile Save + Compare
- Save profile -> open compare modal -> inspect diff

## Flow E: Private-Demo Mode
- Toggle mask on -> verify cards masked -> copy raw value still works

Each flow strip should include:
- Step number
- Trigger
- Visual state
- System feedback

## 6. Component Inventory for Wireframes

## 6.1 Navigation and Context
- Scope segmented control
- View tabs
- Info bar (title + count + search summary)

## 6.2 Input and Filtering
- Search input + clear affordance
- Pagination control (prev/page/next)
- Modal text inputs/selects/textarea

## 6.3 Action Controls
- Primary action buttons
- Dropdown action groups
- Command palette list items

## 6.4 Data Presentation
- Cookie card
- Domain group container
- Storage card
- Profile diff rows
- Empty/error placeholders

## 6.5 Safety Components
- Policy chip (`Compliant` / warning count)
- Bulk-delete preview meta rows
- Typed confirmation input block
- Restore affordance

## 6.6 Utility Components
- Redaction toggle control
- Toast notifications

## 7. Component State Matrix
Each component needs at least these states:

## Buttons
- default
- hover
- focus-visible
- disabled
- loading (where applicable)

## Inputs
- default
- focus
- error
- disabled

## Cards
- default
- hover
- selected (if introduced)
- pinned (cookie card)
- masked value mode

## Dropdowns/Modals
- closed
- open
- blocking error

## Status Chips
- compliant
- warning

## 8. Interaction and Motion Notes
Keep motion minimal and functional:
- Modal open/close: short fade + slight vertical rise
- Dropdown open: instant or subtle fade
- Toast: quick fade-in and timed fade-out
- No decorative/parallax motion

Latency cues:
- show loading text/skeleton for fetch-in-progress
- disable destructive confirm while executing

## 9. Visual Hierarchy Guidance for Designers

## 9.1 Emphasis Order (Top Priority)
1. Scope + context clarity
2. Search and result relevance
3. Primary task actions (add/import/export)
4. Data cards and quick actions
5. Safety/advanced utilities

## 9.2 Density and Rhythm
- Favor compact vertical rhythm for scanning
- Preserve enough spacing around dangerous controls
- Use stronger grouping boundaries for toolbar clusters

## 9.3 Elegant Tone Constraints
- Avoid heavy gradients, ornamental chrome, or novelty visuals
- Avoid overuse of bright danger colors
- Use typography and spacing as primary structure tools

## 10. Content Design Reference (Microcopy)
Recommended labels:
- `Mask: On` / `Mask: Off`
- `Delete Cookies` (not just `Delete`)
- `Import Profile`
- `Compare Saved Profile`
- `No differences detected.`

Error patterns:
- `Invalid JSON: <reason>`
- `Storage is unavailable for this page.`
- `Type "DELETE <count>" to confirm deletion.`

## 11. Accessibility Wireframe Requirements
Annotate in frames:
- Tab order numbers for each modal
- Keyboard shortcuts (`Ctrl+K`, `Cmd+K`, `Esc`)
- Focus return target after modal close
- Non-color warning representation

Minimum checks for handoff:
- Contrast-compliant text and status chips
- Focus indicators visible in every interactive component
- All icon-only controls with labels/tooltips

## 12. Figma File Structure Recommendation

Pages:
1. `00 Foundations`
2. `01 Components`
3. `02 Core Screens`
4. `03 Modals`
5. `04 Flows`
6. `05 States + Edge Cases`
7. `06 Handoff`

Inside `06 Handoff`, include:
- Redline spacing
- Component state list
- Interaction notes
- Open questions / decisions log

## 13. Engineering Handoff Checklist
Before implementation starts, ensure:
1. Every existing action in current UI has a mapped surface in redesigned wireframes.
2. No safety behavior is removed (preview, typed confirm, restore).
3. Storage/cookie scope distinctions are explicit in UI.
4. Import/export/profile flows include mode-specific guidance.
5. Empty/error/loading states are fully designed.

## 14. QA Scenario Checklist for Design Validation
Design should be testable against these checkpoints:
1. User can identify current scope and domain in under 2 seconds.
2. User can find search and pagination instantly.
3. User can understand bulk delete impact before confirming.
4. User can discover restore after deletion without help.
5. User can compare profile differences without reading docs.
6. Masking mode is obvious and reversible.
7. Command palette is discoverable by both button and shortcut.

## 15. Suggested Design Review Agenda
1. Review IA and action grouping
2. Validate top 5 user flows end-to-end
3. Critique destructive flow clarity
4. Critique diff readability and decision support
5. Accessibility review pass
6. Handoff readiness check

---

This brief should be used as the direct execution sheet for wireframing and high-fidelity UI exploration.
