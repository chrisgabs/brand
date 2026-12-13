// Writes assets/pattern-grid.svg and assets/pattern-hex.svg
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'pattern-grid.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M32 0H0V32" fill="none" stroke="#0F172A" stroke-opacity="0.045" stroke-width="1"/></svg>\n`);
// pointy-top hexagon grid, thin line, like an H3 map
const R = 22, w = Math.sqrt(3) * R, rows = 8, cols = 10;
let paths = '';
for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
  const cx = q * w + (r % 2 ? w / 2 : 0) + R, cy = r * R * 1.5 + R;
  const pts = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 180 * (60 * i - 30); return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`; }).join(' ');
  paths += `<polygon points="${pts}"/>`;
}
const W = Math.ceil(cols * w + w), H = Math.ceil(rows * R * 1.5 + R * 1.5);
writeFileSync(join(out, 'pattern-hex.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" stroke="#94A3B8" stroke-width="1">${paths}</svg>\n`);
