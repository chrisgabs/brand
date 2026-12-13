# Bayquen brand: Blueprint design system

The personal brand of Christian Bayquen, written down so any tool or person can use it: a website, slides, a PDF, a poster, a README, a social card.

The look is called **Blueprint**: flat, thin-lined, square-cornered, set on a faint engineer's grid, with monospace labels and one teal accent.

## Install from git

```
npm install github:chrisgabs/brand#main
```

```js
import { Button } from 'bayquen-brand';       // Svelte 5 components (svelte is a peer dependency)
import 'bayquen-brand/tokens.css';            // CSS variables
import 'bayquen-brand/fonts.css';             // web fonts
```

Tailwind preset: `bayquen-brand/tailwind-preset`.

## What is in here

| Path | What it is |
| --- | --- |
| `tokens/tokens.json` | The source of truth. Colors, type, spacing, borders, layout, motion, in the [W3C Design Tokens](https://www.designtokens.org/) format. Edit this file, nothing else, to change the brand. |
| `guidelines/BRAND.md` | Principles, voice, usage rules, components and patterns, dos and don'ts. |
| `assets/` | SVG logo mark (color and one-color), grid and hexagon patterns, the generated pixel avatar. |
| `dist/` | Generated from the tokens: `tokens.css` (CSS variables) and `tailwind-preset.cjs`. Committed so consumers do not need to build. |
| `svelte/` | Svelte 5 components for the system (plain source, no build step). See `svelte/README.md`. |
| `reference/index.html` | One-page visual reference. Open it in a browser. |
| `scripts/` | Zero-dependency Node scripts that generate `dist/` and the assets. |

## Use it

- **Anything that reads JSON or tokens** (Figma variables, Style Dictionary, slide themes): read `tokens/tokens.json`.
- **A Svelte or SvelteKit site:** use the components in `svelte/` together with `dist/tokens.css`.
- **Any other website:** import `dist/tokens.css`, or add `dist/tailwind-preset.cjs` as a Tailwind preset (`presets: [require('bayquen-brand/dist/tailwind-preset.cjs')]`).
- **A document, slide or poster:** follow `guidelines/BRAND.md`; the hex values and font names are in the tokens.
- **An AI assistant:** point it at `CLAUDE.md`, `guidelines/BRAND.md` and `tokens/tokens.json`.

## Change it

1. Edit `tokens/tokens.json`.
2. Run `npm run build` (Node 18 or newer, no install step).
3. Open `reference/index.html` to check the result, then commit.

## Status

Version 0.2. Extracted from the portfolio redesign. Svelte 5 components live in `svelte/`; other platforms follow the specs in `guidelines/BRAND.md`.
