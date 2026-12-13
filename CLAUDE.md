# Bayquen brand design system

Platform-neutral personal brand system. It is not tied to any framework.

## Rules
- `tokens/tokens.json` is the single source of truth. Never hand-edit `dist/`; run `npm run build`.
- Follow `guidelines/BRAND.md` for anything visual. Use tokens, never raw hex values or pixel sizes, when working in this repo.
- Keep the repo dependency-free (plain Node scripts). Do not add a framework.
- Keep everything local. Do not push to any remote unless asked.

## Commands
- `npm run build`: regenerate `dist/tokens.css`, `dist/tailwind-preset.cjs`, the patterns and the avatar.

## When changing a token
Update the token, rebuild, check `reference/index.html`, update `guidelines/BRAND.md` if a rule changes, and keep text/background pairs at 4.5:1 contrast or better.
