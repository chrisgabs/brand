# Blueprint components for Svelte 5

Plain Svelte 5 source (runes, plain JavaScript with JSDoc), no build step and no dependencies. The styles use the CSS variables from `../dist/tokens.css`, so **load that file once** in your app and the components follow the tokens.

## Use in a SvelteKit app

```js
// src/routes/+layout.svelte
import 'bayquen-brand/dist/tokens.css'; // or copy dist/tokens.css into your app
import 'bayquen-brand/dist/fonts.css'; // optional: loads Space Grotesk and IBM Plex Mono
```

```svelte
<script>
  import { Button, Card, Tag, SectionHeader, Tabs, PixelAvatar, GridBackground } from 'bayquen-brand-svelte';
  let tab = $state('work');
</script>

<GridBackground>
  <SectionHeader number={1} label="About" />
  <PixelAvatar name="Christian Bayquen" />
  <Card corners>
    <Tag>Golang</Tag>
    <Button href="/projects">View all projects →</Button>
  </Card>
</GridBackground>
```

Install from a local folder while the repo is private: `npm i ../bayquen-brand/svelte`, or add it as a git dependency later.

Fonts: the components expect `Space Grotesk` and `IBM Plex Mono` (tokens `--font-sans` and `--font-mono`). Load them from Google Fonts or self-host them.

## Components

| Component | Props | Notes |
| --- | --- | --- |
| `Button` | `href`, `type`, children | `<a>` with `href`, else `<button>`. Hover and focus go accent. |
| `Tag` | children | Mono chip. |
| `Card` | `corners`, `header` (snippet), children | Border goes accent on hover. `corners` adds corner marks. |
| `Callout` | `label`, children | Always framed with corner marks. |
| `CornerMarks` | none | Four 7px squares; place inside a `position: relative` frame. |
| `SectionHeader` | `number`, `label`, `level` | Renders `[01] LABEL ————`. |
| `Tabs` | `tabs` `[{id,label}]`, `value` (bindable), `label`, `panel` (snippet receiving the id) | `tablist` semantics, arrow, Home and End keys. |
| `Checkbox` | `checked` (bindable), `label` or children | Real `input`, visually hidden. |
| `Table` | children (`thead`, `tbody`) | Styles plain `th` and `td` inside; scrolls sideways. |
| `CodeBlock` | `code`, `lang`, `html` | Copy button. `html` is optional pre-highlighted markup using spans `.k` `.s` `.c` `.f`. |
| `Mark` | `size`, `mono`, `title` | Inline logo mark. `mono` uses `currentColor`. |
| `GridBackground` | children | Paper with the 32px grid; page level only. |
| `PixelAvatar` | `name`, `salt`, `size`, `interactive` | Seeded from the name; build-in, glow, irises follow the pointer, click regenerates. |
| `SpotlightReveal` | `radius`, `art` (snippet), children | Art stays invisible until the pointer reveals a circle of it. Hidden below 760px and with reduced motion. |
| `Lightbox` | `open` (bindable), `index` (bindable), `images` `[{src,alt}]`, `title`, `onclose` | Scroll lock, focus trap, focus return, arrows, Esc, swipe, wraps. |
| `Pagination` | `page` (bindable, 1-based), `pages`, `siblings`, `label`, `onchange`, `href` `(page) => url` | `nav` with prev/next and numbers; `aria-current="page"`, page buttons named like `01, page 1` (the accessible name starts with the visible text, WCAG 2.5.3), disabled ends, hidden when `pages` is 1. |
| `Drawer` | `open` (bindable), `side` (`left`, `right`, `bottom`), `title`, `onclose`, children | Modal panel with scrim, `aria-modal`, focus trap, focus return, scroll lock, Esc. Use for the mobile filter. |

`avatar.js` also exports the pure generator: `avatarGrid(seed)`, `seedFor(name, salt)`, `hashName`, `mulberry32` and `EYES`.

## Notes

- Every component respects `prefers-reduced-motion`.
- Colors, spacing and motion come only from tokens; change them in `../tokens/tokens.json` and run `npm run build` in the repo root.
- Hover and pointer effects are desktop only; touch devices get the static state.

## Tests

`npm test` (from this folder) runs the avatar generator tests and, if `svelte` is installed (`npm i -D svelte`), compiles every component for both client and server.
