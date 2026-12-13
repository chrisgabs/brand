/**
 * Page numbers to show: always first and last, the current page with `siblings` on each side,
 * and `null` where pages are skipped (rendered as an ellipsis).
 * @param {number} page current page, 1-based
 * @param {number} total number of pages
 * @param {number} siblings pages kept on each side of the current one
 * @returns {(number|null)[]}
 */
export function pageItems(page, total, siblings = 1) {
	const keep = new Set([1, total]);
	for (let p = page - siblings; p <= page + siblings; p++) if (p >= 1 && p <= total) keep.add(p);
	const out = [];
	let last = 0;
	for (const p of [...keep].sort((a, b) => a - b)) {
		if (p - last === 2) out.push(last + 1);
		else if (p - last > 2) out.push(null);
		out.push(p);
		last = p;
	}
	return out;
}

/** Visible text of a page button: zero-padded, e.g. 1 -> "01". */
export function pageText(p) {
	return String(p).padStart(2, '0');
}

/** Accessible name of a page button. Starts with the visible text so it satisfies WCAG 2.5.3 (label in name). */
export function pageName(p) {
	return `${pageText(p)}, page ${p}`;
}
