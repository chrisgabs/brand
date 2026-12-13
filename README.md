# Bayquen brand: Blueprint design system

The personal brand of Christian Bayquen, written down so any tool or person can use it: a website, slides, a PDF, a poster, a README, a social card.

The look is called **Blueprint**: flat, thin-lined, square-cornered, set on a faint engineer's grid, with monospace labels and one teal accent.

## What is in here

| Path | What it is |
| --- | --- |
| `tokens/tokens.json` | The source of truth. Colors, type, spacing, borders, layout, motion, in the [W3C Design Tokens](https://www.designtokens.org/) format. Edit this file, nothing else, to change the brand. |
| `guidelines/BRAND.md` | Principles, voice, usage rules, components and patterns, dos and don'ts. |
| `assets/` | SVG logo mark (color and one-color), grid and hexagon patterns, the generated pixel avatar. |
| `dist/` | Generated from the tokens: `tokens.css` (CSS variables) and `tailwind-preset.cjs`. Committed so consumers do not need to build. |
| `reference/index.html` | One-page visual reference. Open it in a browser. |
| `scripts/` | Zero-dependency Node scripts that generate `dist/` and the assets. |

## Use it

- **Anything that reads JSON or tokens** (Figma variables, Style Dictionary, slide themes): read `tokens/tokens.json`.
- **A website:** import `dist/tokens.css`, or add `dist/tailwind-preset.cjs` as a Tailwind preset (`presets: [require('bayquen-brand/dist/tailwind-preset.cjs')]`).
- **A document, slide or poster:** follow `guidelines/BRAND.md`; the hex values and font names are in the tokens.
- **An AI assistant:** point it at `CLAUDE.md`, `guidelines/BRAND.md` and `tokens/tokens.json`.

## Change it

1. Edit `tokens/tokens.json`.
2. Run `npm run build` (Node 18 or newer, no install step).
3. Open `reference/index.html` to check the result, then commit.

## Status

Version 0.1. Extracted from the portfolio redesign. The website's component implementations (Svelte) are not in this repo yet; they are described as specs in `guidelines/BRAND.md`.
