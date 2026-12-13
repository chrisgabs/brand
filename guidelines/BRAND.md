# Blueprint brand guidelines

Version 0.1. Tokens referenced here live in `tokens/tokens.json`.

## 1. Principles

1. **Flat.** No shadows, gradients, blur or rounded corners. Depth comes from borders and layout.
2. **Thin-lined.** 1px borders and hairlines. A 2px line means "active", nothing else.
3. **Engineer's grid.** The paper has a faint 32px grid. Things sit on it like drafting paper.
4. **Mono for labels.** Anything that labels, counts, dates or acts (buttons, tags, nav, counters) is monospace. Anything that is read is sans.
5. **One accent.** Teal is the only color. It marks what is active, hovered, linked or counted. Use it sparingly; if everything is teal, nothing is.
6. **Quiet motion.** Short, purposeful, and fully switched off for reduced motion.
7. **Show the work.** Decoration comes from the work itself: hexagon maps, pipelines, trees, pixels.

## 2. Color

| Token | Value | Role |
| --- | --- | --- |
| `paper` | `#FAFAF7` | Page background, always over the grid |
| `surface` | `#FFFFFF` | Cards, buttons, inputs, code blocks |
| `wash` | `#EEF1F5` | Image placeholders, quiet fills |
| `ink` | `#0F172A` | Headings, strong borders, bullets |
| `text` | `#334155` | Body copy |
| `muted` | `#55607A` | Secondary text, labels, captions |
| `line` | `#CBD2DC` | Hairlines and quiet borders (decoration only) |
| `accent` | `#0F766E` | Active, hover, links, counters, fills for emphasis |
| `status-ok` | `#16A34A` | Status dot only |
| `iris` | `#8B94A5` | Avatar iris (decoration only) |

**Contrast (measured).** `ink` on `paper` 17.1:1. `text` on `paper` 9.9:1. `muted` on `paper` 6.0:1, on `surface` 6.3:1, on `wash` 5.6:1. `accent` on `paper` 5.2:1, on `surface` 5.5:1; white on `accent` 5.5:1. `code-string` on `surface` 7.1:1. All text pairs pass 4.5:1.

**Not for text:** `line` (1.5:1), `iris` (2.9:1) and `status-ok` (3.2:1) are decoration or status only.

**Accent swaps.** `accent-alt-blue`, `accent-alt-amber` and `accent-alt-berry` also pass 4.5:1 on `paper` and may replace the accent for a sub-brand or a theme. Use exactly one accent per piece.

## 3. Typography

- **Space Grotesk** for headings and reading. **IBM Plex Mono** for labels and code. Both are free (Google Fonts).
- Weights: 400 body, 500 labels and statements, 600 titles.
- Scale (px): 11 / 12 / 13 / 14 / 15 / 16 / 17 / 18 / 20 / 22 / 26 / 28 / 32 / 40. Page titles 40 (32 or 28 on small screens), card titles 20, body 16 to 17 with 1.65 to 1.75 line height, mono labels 11 to 12.
- Titles: tracking -0.02em. Mono labels: uppercase with 0.06 to 0.08em tracking, or lowercase for dates and counters.
- Never mix a third typeface. Never set body text in mono, or labels in sans.

## 4. Space, borders, layout

- Spacing steps (px): 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 56, 64. Prefer 8, 16, 24, 32, 48.
- Borders: 1px `ink` for strong edges (cards, buttons, containers), 1px `line` for quiet dividers. Radius is always 0.
- Corner marks: a 7px square, `paper` fill, 1px `ink` border, centered on each corner of a framed card. Use on hero cards and callouts, not on every card.
- Container: max 1280px, 1px `ink` left and right edges. Reading column: 720px.
- Breakpoints: below 760px decorative art is hidden; from 900px the sidebar becomes sticky and layouts go two-column.
- Grid: 32px cells, `grid` color lines, on the page background only, never inside cards.

## 5. Motion

| Use | Duration |
| --- | --- |
| Hover color and border | 150ms |
| Overlay fade | 180ms |
| Panel enter (fade and 8px rise) | 220ms |
| Reveals | 350ms |
| Avatar build-in | 45ms per cell of distance from center |

Easing: ease or ease-out. With `prefers-reduced-motion`, all of these become instant and the pointer-follow effects (avatar irises, spotlight) are off.

## 6. Components

All components are square, 1px bordered, `surface` fill, with a mono label.

- **Button / link button.** Mono 12px, weight 500, `ink` border, white fill, 6x10 padding (8x12 on touch). Hover: text and border turn `accent`. Never fill the button dark and never turn its text white on hover.
- **Tag.** Mono 12px, `line` border, white fill, `text` color, 3x8 padding.
- **Card.** White, 1px `ink` border. Hover: border turns `accent`. Header bar for metadata when needed (mono, uppercase, bottom border).
- **Section header.** `[01]` in accent mono, the label in uppercase mono, then a 1px `line` rule filling the rest of the row.
- **Tabs.** Mono 12px; the active tab is `accent` with a 2px accent underline; the rest are `muted`.
- **Checkbox.** 16px square, 1px `ink` border; on = accent fill with a small white square.
- **Callout.** White box, 1px `ink` border, four corner marks, accent mono label above the text.
- **Code block.** White, 1px `ink` border, header bar with the language and a Copy button; keywords `accent`, strings `code-string`, comments `muted`.
- **Table.** 1px `ink` outer border, mono uppercase header on `paper`, `line` row dividers.
- **Dialog / lightbox.** `overlay` behind; panel is `paper` with corner marks and a white title bar.

## 7. Signature patterns

- **Numbered sections** (`[01] Experience`) for any long page or slide deck.
- **The pixel avatar.** 7x7, mirrored, face-shaped, seeded from the name (FNV-1a with mulberry32), accent pixels, two faint gray irises that follow the pointer. `scripts/avatar.mjs` generates a static version.
- **Spotlight reveal.** Line art that is invisible until a soft circle (about 110px) around the pointer reveals it.
- **Work art.** Thin-line hexagon grids, product trees, pipelines and dashboards, drawn in a gray stroke with a few accent fills. They illustrate the work (maps, PLM, security pipelines) and never compete with text.
- **Scroll-spy nav.** The active item turns accent and gets a `■` after its number.

## 8. Voice

- Plain, first person, specific. Say what was built and what it did.
- Short sentences. No hype words ("passionate", "cutting-edge") unless quoting.
- Engineers' shorthand is fine in labels and comments: `// coming soon`, `Showing 4 of 18`.
- No exclamation marks in product or portfolio copy.
- Placeholders use the comment style: `// no posts with this tag yet`.

## 9. Applying it beyond the web

- **Slides:** `paper` background with the grid on title slides only; `[01]`-style section labels; one accent; no photos with rounded masks.
- **Documents and PDFs:** Space Grotesk body, mono labels, 1px rules, no colored backgrounds.
- **Social cards and posters:** `paper` + grid, the mark top-left, one line-art motif, one accent.
- **README and code:** use the mark and mono headings; keep badges to the accent color or gray.
- **Print:** replace the grid with a 5% ink grid or omit it; check the accent stays distinguishable from `ink` in grayscale.

## 10. Do and don't

| Do | Don't |
| --- | --- |
| Use 1px borders and square corners | Round corners, shadows or glows |
| Use one accent for state and emphasis | Use several colors or a gradient |
| Label with mono, read in sans | Set body text in mono |
| Let art come from the work | Use stock illustration or emoji |
| Switch off motion for reduced motion | Animate for its own sake |
| Keep text at 4.5:1 or better | Put `line`, `iris` or `status-ok` text on paper |

## 11. Assets

- `assets/mark.svg`: framed square with corner marks and an accent square. Use on `paper` or white, at 24px or larger, with clear space equal to the mark's width / 4.
- `assets/mark-mono.svg`: one-color version using `currentColor`.
- `assets/pattern-grid.svg`: a 32px grid tile. `assets/pattern-hex.svg`: the hexagon map pattern.
- `assets/avatar-christian-bayquen.svg`: the avatar for the name "Christian Bayquen", salt 0.

## 12. Versioning

Semantic versions. A change to a token's value is a minor version; renaming or removing a token is a major version. Record changes in a CHANGELOG when the first release is tagged.
