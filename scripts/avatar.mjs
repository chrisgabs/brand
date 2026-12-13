// Generates the pixel avatar as an SVG. Same name + salt always gives the same avatar.
// Usage: node scripts/avatar.mjs "Christian Bayquen" [salt] > assets/avatar.svg
const name = process.argv[2] ?? 'Christian Bayquen';
const salt = Number(process.argv[3] ?? 0);
let h = 0x811c9dc5;
for (const ch of name) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
let t = (h + salt) >>> 0;
const rnd = () => { t = (t + 0x6d2b79f5) >>> 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const p = (q) => rnd() < q;
const half = [[0, 0, p(0.55), 1], [0, p(0.6), 1, 1], [0, 1, 0, 1], [0, 1, 1, p(0.5)], [0, p(0.3), p(0.7), 1], [p(0.3), 1, 1, 1], [1, 1, 1, p(0.85)]];
const grid = half.map((q) => { const a = q.map(Boolean); return [a[0], a[1], a[2], a[3], a[2], a[1], a[0]]; });
const ACCENT = '#0F766E', IRIS = '#8B94A5';
let rects = '';
grid.forEach((row, y) => row.forEach((on, x) => { if (on) rects += `<rect x="${x + 0.06}" y="${y + 0.06}" width="0.88" height="0.88" fill="${ACCENT}"/>`; }));
// eye gaps are row 2, columns 2 and 4: draw a faint iris centered in each
for (const x of [2, 4]) rects += `<rect x="${x + 0.25}" y="${2 + 0.25}" width="0.5" height="0.5" fill="${IRIS}" fill-opacity="0.6"/>`;
process.stdout.write(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" width="196" height="196" shape-rendering="crispEdges" role="img" aria-label="Pixel avatar generated from the name ${name}">${rects}</svg>\n`);
