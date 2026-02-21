# Cookie Snatcher UI Overhaul Design Spec

## 1. Purpose
This document defines the user experience blueprint for a full UI overhaul of Cookie Snatcher while preserving product behavior and safety.

It is intended for:
- Product designers
- UX writers
- Frontend engineers
- QA and release stakeholders

This spec focuses on:
- What the product does today
- How users actually use it
- Which flows are critical vs secondary
- What a refined, elegant redesign should optimize

## 2. Product Context
Cookie Snatcher is a Side Panel extension for Chrome used to inspect and manage browser state in active development and debugging workflows.

State surfaces covered:
- Cookies
- `localStorage`
- `sessionStorage`

The product is not a general browser. It is an operational tool used in short, high-intent sessions.

## 3. Experience Principles

## 3.1 Design Pillars
1. Operational clarity
- Users should instantly know where they are (scope + domain + count).

2. Safe power
- Advanced actions must remain fast but guarded.

3. Low cognitive load
- Frequent tasks should take 1-3 interactions.

4. Predictable structure
- Similar interactions should behave identically across cookies and storage.

5. Professional restraint
- Visual style should feel precise, calm, and trustworthy.

## 3.2 What “Elegant” Means Here
- Minimal visual noise
- Strong information hierarchy
- Fewer but clearer controls
- Typography-led readability
- Reduced modal friction where possible
- Purposeful micro-interactions only

## 4. Typical Users and Motivations

## 4.1 Frontend/Product Engineer
Goals:
- Validate auth/session state quickly
- Edit cookie/storage values and retest app behavior
- Copy values into API tools/dev tooling

Usage pattern:
- Frequent short sessions
- Repeated inspect -> edit -> refresh cycle

## 4.2 QA Engineer
Goals:
- Reproduce scenarios consistently
- Run cleanup/reset flows repeatedly
- Import predefined state payloads

Usage pattern:
- Batch operations
- Heavy use of import/export and destructive ops

## 4.3 Support/Debug Engineer
Goals:
- Compare customer environment state to known-good profile
- Identify missing/extra keys quickly

Usage pattern:
- Profile save/compare
- Use read + diff more than mutation

## 4.4 Security/Compliance Aware Developer
Goals:
- Detect risky cookie configuration
- Avoid exposing sensitive values in demos/screenshares

Usage pattern:
- Use governance warnings
- Keep masking mode on

## 5. Real-World Usage Modes
This should drive information hierarchy in redesign.

## 5.1 Mode A: Rapid Inspection (most frequent)
- Open panel
- Search/filter
- Copy value/name/key

Primary needs:
- Fast scanability
- Minimal friction
- Accurate context labels

## 5.2 Mode B: Controlled Mutation
- Add/Edit/Delete cookie or storage key
- Validate behavior immediately

Primary needs:
- Clear validation feedback
- Strong form affordances
- Safe defaults

## 5.3 Mode C: Environment Transfer
- Export filtered/full state
- Import payloads
- Save/load profile state

Primary needs:
- Schema confidence
- Good error messages
- Version compatibility visibility

## 5.4 Mode D: Safe Cleanup and Recovery
- Bulk delete filtered subsets
- Restore snapshot if needed

Primary needs:
- Pre-flight transparency
- Explicit confirmation
- Fast rollback confidence

## 6. Current Capability Inventory

## 6.1 Browsing and Context
- Scope switching: Cookies / localStorage / sessionStorage
- Cookie-only secondary tab switch: Current Domain / All Domains
- Search + top pagination
- Live data refresh on active-tab context changes

## 6.2 Cookie Management
- Add, edit, delete
- Pin/unpin
- Copy Name/Value/All JSON
- Import and export JSON
- Bulk delete variants (filtered/session/non-pinned)

## 6.3 Storage Management
- Read, add, edit (including key rename), delete
- Copy Key/Value/All JSON
- Import/export with validation and scope checks

## 6.4 Safety Features
- Bulk-delete dry-run preview
- Typed destructive confirmation phrase
- Snapshot capture + restore

## 6.5 Profile Workflows
- Save profile (cookies + localStorage + sessionStorage)
- Compare selected profile to current state (added/removed/changed)
- Versioned profile export and profile import
- Legacy profile migration support

## 6.6 Governance + Power User Features
- Cookie policy warnings (Secure/HttpOnly/SameSite)
- Value masking/redaction mode
- Command palette with `Ctrl+K` / `Cmd+K`

## 7. Key User Journeys (Canonical Flows)

## Journey 1: “I need one cookie value now”
1. Open side panel.
2. Stay in Cookies + Current Domain.
3. Search by cookie name.
4. Copy Value.

Success criteria:
- <= 10 seconds end-to-end
- No modal required

## Journey 2: “I need to change a storage key and verify app behavior”
1. Switch to localStorage/sessionStorage.
2. Search existing key or click Add.
3. Save updated value.
4. Verify app behavior in page.

Success criteria:
- Clear success feedback
- Easy repeat of action

## Journey 3: “I need to remove risky session state safely”
1. Filter cookies.
2. Choose bulk-delete mode.
3. Review preview + counts.
4. Type confirmation phrase.
5. Delete.
6. If mistake, use Restore.

Success criteria:
- User knows exact impact before execute
- Recovery is discoverable and reliable

## Journey 4: “I need to compare current tab state against saved staging profile”
1. Open Profiles -> Compare.
2. Select profile.
3. Read summary counts and diff list.
4. Decide follow-up action.

Success criteria:
- Diff is legible and trustworthy
- Added/Removed/Changed meaning is explicit

## Journey 5: “I am screensharing and need privacy-safe display”
1. Toggle Mask On.
2. Continue operations normally.
3. Copy actions still use raw values.

Success criteria:
- On-screen values remain hidden
- Functional workflows are unaffected

## 8. Information Architecture for Overhaul

## 8.1 Proposed Structural Model
A three-layer mental model:
1. Context layer
- Scope, domain, count, search status

2. Action layer
- Primary operations
- Safety and utility actions

3. Data layer
- List/grid/table visualization
- Inline quick actions

## 8.2 Recommended IA (Desktop Side Panel)
Top-level sections:
- Context Bar
  - Scope segmented control
  - View tab control (cookie scope only)
  - Context title + item count

- Operations Bar
  - Search
  - Primary actions (Add, Import, Export)
  - Utility cluster (Mask, Commands)
  - Safety cluster (Bulk Delete, Restore)
  - Profile cluster (Save, Compare, Import, Export)

- Data Region
  - Sticky pagination controls
  - Results list
  - Empty/error/loading surfaces

## 8.3 Action Grouping Rationale
Design should reduce action entropy by grouping by intent:
- Create/update
- Transfer
- Safety/recovery
- Advanced/power

## 9. Interaction Contracts

## 9.1 Search
- Instant filter with no explicit submit.
- Preserve search state while staying in same scope/view.
- Clear button always visible when query exists.

## 9.2 Pagination
- Top placement for reachability.
- Sticky in scroll area.
- Disabled state clearly communicated.

## 9.3 Modal Behavior
- Use for high-risk and high-structure tasks only.
- Modal hierarchy must prevent stacked ambiguity.
- Close actions: explicit close button + cancel + escape where safe.

## 9.4 Destructive Interaction Rules
- Always preview before bulk destructive action.
- Require explicit typed phrase for high-impact deletes.
- Restore action must remain visible post-delete.

## 9.5 Feedback System
- Toasts for success/failure of operational actions.
- Inline field errors for forms/import payload issues.
- Empty-state messaging must include next action guidance.

## 9.6 Command Palette
- Global shortcut support in focused panel.
- Search by command title and keywords.
- Enter executes top result.
- Clear blocked-action explanation.

## 10. Content and UX Writing Guidelines
Tone:
- Precise
- Neutral
- Short
- Actionable

Rules:
- Prefer “what happened + next step”.
- Avoid vague errors (“Something went wrong”).
- Use concrete nouns (`cookie`, `key`, `profile`, `scope`).

Examples:
- Good: `Storage key "theme" saved.`
- Better error: `This payload targets localStorage, but current scope is sessionStorage.`

## 11. Visual Direction for Overhaul

## 11.1 Desired Look and Feel
- Technical editorial: clean, measured, high signal density
- Calm color use with intentional emphasis on risk/success states
- Strong typographic hierarchy over decorative styling

## 11.2 Layout Character
- Compact but breathable
- Tight vertical rhythm for list scanning
- Clear separation between control surfaces and data surfaces

## 11.3 Interaction Visuals
- Minimal transitions (fade/slide) for modal and panel opens
- Distinct hover/focus states for keyboard and mouse parity
- Persistent visible focus ring for accessibility

## 11.4 Component Styling Priorities
1. Scope control clarity
2. Search affordance prominence
3. List readability under dense data
4. Safety UI contrast (delete/restore warnings)

## 12. Accessibility Requirements
Required for overhaul acceptance:
- Keyboard reachable for all controls
- Focus order matches visual order
- Visible focus indicators
- ARIA labels for icon-only controls
- Sufficient contrast for text and status chips
- Non-color-only warning communication
- Modal focus trap and return focus handling

## 13. State and Edge Case Matrix

## 13.1 Loading States
- Initial page load
- Scope switch load
- Import/export processing
- Restore in progress

## 13.2 Empty States
- No cookies for domain
- No storage keys for origin
- No search matches
- No saved profiles
- No snapshot available

Each empty state should include one recommended action CTA.

## 13.3 Error States
- Invalid JSON
- Invalid schema/payload
- Restricted page context
- Storage bridge unavailable
- Permission/runtime API failures

Each error should:
- Identify cause category
- Suggest immediate recovery action

## 14. Data Safety and Trust UX
- Destructive actions must never feel silent.
- Snapshot capture should be visible in language and UI affordance.
- Sensitive values should support private-display mode without losing operational utility.
- Policy warning chips should be explanatory, not alarmist.

## 15. Redesign Deliverables for Designers

## 15.1 Required Artifacts
1. Information architecture map
2. Primary flow wireframes (all 5 canonical journeys)
3. High-fidelity screens for:
- main panel (cookie scope)
- storage scope
- bulk delete preview
- profile diff
- command palette
4. Component spec sheet (states + variants)
5. Interaction motion notes
6. Accessibility annotation pass

## 15.2 Recommended Additional Artifacts
- Empty/error state matrix
- Content style guide excerpt
- Usability test script for top 5 tasks

## 16. UX Acceptance Criteria for Overhaul
A redesign is acceptable when:
1. All existing capabilities remain functionally reachable.
2. Critical user journeys are faster or clearer than current UX.
3. Safety affordances (preview/typed confirm/restore) are preserved or improved.
4. Accessibility requirements are met.
5. No regression in operational confidence (copy/import/export/edit/delete).

## 17. Implementation Handoff Notes
- Keep behavior contracts in `app/` modules unchanged unless intentionally versioned.
- If new interaction model changes payloads, update schema docs and migration tests.
- Validate with:
  - `npm run lint`
  - `npm run test`
  - `npm run build`
  - `docs/manual-smoke-checklist.md`

## 18. Future Opportunities (Post-Overhaul)
- Persistent “recent actions” timeline for recovery and trust
- Rich diff visualizations (field-level cookie diffs)
- Profile application workflow (not only compare)
- Multi-tab workspace mode
- Optional compact table mode for high-density operations

---

This specification is deliberately implementation-aware and designer-friendly. It should be used as the source brief for UI exploration, critiques, and final handoff.
