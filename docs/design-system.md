# Cookie Snatcher Design System

## Goal
Preserve the current extension look and feel while making UI changes easier, safer, and more consistent.

## Source of Truth
- Tokens: `design-system/tokens.css`
- Component contracts: `design-system/component-contracts.md`
- Existing UI implementation: `styles.css`

## Theme Strategy (No Visual Change)
- The design system introduces semantic `--ds-*` tokens.
- Existing UI variables (`--primary-color`, `--border-color`, etc.) remain in use through alias mapping.
- This keeps current visuals unchanged while allowing future screens/components to use semantic tokens directly.

## Foundation Tokens

## Color
- Brand: `--ds-color-brand-*`
- Neutral scale: `--ds-color-neutral-*`
- Feedback: `--ds-color-warning-*`, `--ds-color-danger-*`

## Surface + Text
- App surface: `--ds-surface-app`
- Card surface: `--ds-surface-card`
- Header surface: `--ds-surface-header`
- Primary text: `--ds-text-primary`
- Secondary text: `--ds-text-secondary`

## Shape, Motion, Elevation
- Radius: `--ds-radius-sm`, `--ds-radius-md`
- Motion: `--ds-motion-standard`
- Shadows: `--ds-shadow-sm`, `--ds-shadow-md`

## Usage Rules
1. New UI work must use tokens from `design-system/tokens.css`.
2. Avoid adding hardcoded color values to `styles.css`.
3. If a new visual value is required, add token first, then use it.
4. Keep component selector contracts aligned with `design-system/component-contracts.md`.

## Change Process
1. Propose token/component contract updates.
2. Apply token changes.
3. Apply implementation changes.
4. Run validation:
- `npm run lint`
- `npm run test`
- `npm run build`

## Current Status
- Tokenized theme foundation is in place.
- Existing UI still renders with the same visual style as before.
- Roadmap is aligned to maintain this system as features are added.
