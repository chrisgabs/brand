# Changelog

## 0.3.0
- Added `Pagination` (prev/next, page numbers, `aria-current`, disabled ends, optional links) and `Drawer` (left, right or bottom modal panel with scrim, focus trap, Esc, `aria-modal`) to `svelte/`, plus the `pageItems` helper and tests.
- Root package is now installable by git URL (`"bayquen-brand": "github:chrisgabs/brand#main"`): `svelte` field, `exports` map (`.`, `bayquen-brand/tokens.css`, `/fonts.css`, `/dist/*`, `/svelte/*`), `files` and `svelte` peer dependency.

## 0.2.0
- Added `svelte/`: 15 Svelte 5 components (Button, Tag, Card, Callout, CornerMarks, SectionHeader, Tabs, Checkbox, Table, CodeBlock, Mark, GridBackground, PixelAvatar, SpotlightReveal, Lightbox), the avatar generator and tests.

## 0.1.0
- Initial extraction of the Blueprint system from the portfolio redesign: tokens, guidelines, assets, generators and a one-page reference.
