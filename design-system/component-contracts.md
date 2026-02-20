# Cookie Snatcher Design System Contracts

This document maps the existing UI selectors to design-system roles so we can evolve safely without changing the current visual language.

## 1. Foundations

- Theme source of truth: `design-system/tokens.css`
- Legacy compatibility: existing variables (`--primary-color`, etc.) are aliased to new semantic tokens.
- Current typography baseline remains unchanged:
  - App font stack: `Segoe UI, Tahoma, Geneva, Verdana, sans-serif`
  - Monospace value fields: `Consolas, Monaco, monospace`

## 2. Component Contracts

## A. Header + Search
- Root selectors:
  - `.header`
  - `.search-container`
  - `#search-input`
  - `#clear-search`
- Contract:
  - Header uses `--header-color` surface.
  - Search focus ring uses brand token through existing variable mapping.

## B. Top Actions
- Root selectors:
  - `.global-actions`
  - `.action-btn`
  - `.action-dropdown`
  - `.dropdown-content`
- Contract:
  - Button states (`default`, `hover`, `disabled`) use tokenized surfaces and border colors.

## C. Tabs + Info Bar
- Root selectors:
  - `.tabs`
  - `.tab-btn`
  - `.tab-btn.active`
  - `.info-bar`
- Contract:
  - Active tab color and border are driven by brand tokens.

## D. Cookie Card
- Root selectors:
  - `.cookie-item`
  - `.cookie-item.pinned`
  - `.cookie-inner`
  - `.cookie-details`
  - `.cookie-value`
  - `.cookie-actions`
- Contract:
  - Pinned state uses dedicated pinned surface token.
  - Card elevation and hover elevation are tokenized.

## E. Domain Group Card
- Root selectors:
  - `.domain-section`
  - `.domain-header`
  - `.domain-cookies`
- Contract:
  - Domain group header remains visually aligned with global header color.

## F. Pagination
- Root selectors:
  - `.pagination`
  - `.page-btn`
  - `.page-info`
- Contract:
  - Uses shared action control interaction tokens.

## G. Modal + Forms + Toast
- Root selectors:
  - `.modal`
  - `.modal-content`
  - `.form-actions`
  - `.error-message`
  - `.copied-message`
- Contract:
  - Overlay opacity, elevation, and transition use existing motion/elevation patterns.

## 3. Evolution Rules

1. Add new visual values only in `design-system/tokens.css`.
2. Existing selectors in `styles.css` should consume tokens, not new hardcoded values.
3. Any component redesign should update this contract before implementation.
