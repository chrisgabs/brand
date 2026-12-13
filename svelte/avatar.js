// Pure pattern generator for the pixel avatar. Same name + salt always gives the same grid.
// Template: 7 rows by 4 columns, mirrored. p(x) is true with probability x.

/** FNV-1a hash of a string, as an unsigned 32-bit integer. */
export function hashName(name) {
	let h = 0x811c9dc5;
	for (const ch of name) {
		h ^= ch.charCodeAt(0);
		h = Math.imul(h, 0x01000193) >>> 0;
	}
	return h >>> 0;
}

/** mulberry32 PRNG. Returns a function that yields floats in [0, 1). */
export function mulberry32(seed) {
	let t = seed >>> 0;
	return () => {
		t = (t + 0x6d2b79f5) >>> 0;
		let x = Math.imul(t ^ (t >>> 15), 1 | t);
		x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
		return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * Build the 7x7 avatar grid for a seed.
 * @param {number} seed unsigned 32-bit seed
 * @returns {boolean[][]} 7 rows of 7 booleans (true = filled)
 */
export function avatarGrid(seed) {
	const rnd = mulberry32(seed);
	const p = (q) => rnd() < q;
	const half = [
		[0, 0, p(0.55), 1],
		[0, p(0.6), 1, 1],
		[0, 1, 0, 1],
		[0, 1, 1, p(0.5)],
		[0, p(0.3), p(0.7), 1],
		[p(0.3), 1, 1, 1],
		[1, 1, 1, p(0.85)]
	];
	return half.map((q) => {
		const a = q.map(Boolean);
		return [a[0], a[1], a[2], a[3], a[2], a[1], a[0]];
	});
}

/** Seed for a name and an optional integer salt (default 0). */
export function seedFor(name, salt = 0) {
	return (hashName(name) + (Number(salt) || 0)) >>> 0;
}

/** Cells (row 2, columns 2 and 4) that hold the irises. */
export const EYES = [
	[2, 2],
	[2, 4]
];
