# Bayquen brand design system

Platform-neutral personal brand system. It is not tied to any framework.

## Rules
- `tokens/tokens.json` is the single source of truth. Never hand-edit `dist/`; run `npm run build`.
- Follow `guidelines/BRAND.md` for anything visual. Use tokens, never raw hex values or pixel sizes, when working in this repo.
- Keep the repo dependency-free (plain Node scripts). The only framework code is `svelte/`: plain Svelte 5 source with no build step; svelte is a peer dependency, installed only to run its compile test.
- Svelte components must take every color, size and duration from the CSS variables in `dist/tokens.css`, never hard-coded values, and must respect `prefers-reduced-motion`.
- Keep everything local. Do not push to any remote unless asked.

## Commands
- `npm test`: runs the component tests in `svelte/` (avatar generator, and the compile check when svelte is installed).
- `npm run build`: regenerate `dist/tokens.css`, `dist/tailwind-preset.cjs`, the patterns and the avatar.

## When changing a token
Update the token, rebuild, check `reference/index.html`, update `guidelines/BRAND.md` if a rule changes, and keep text/background pairs at 4.5:1 contrast or better.
