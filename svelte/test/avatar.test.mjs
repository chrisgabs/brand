import { test } from 'node:test';
import assert from 'node:assert/strict';
import { avatarGrid, seedFor, hashName, EYES } from '../avatar.js';

test('same name and salt always give the same grid', () => {
	const a = avatarGrid(seedFor('Christian Bayquen', 0));
	const b = avatarGrid(seedFor('Christian Bayquen', 0));
	assert.deepEqual(a, b);
});

test('a different salt can change the grid, a different name changes the hash', () => {
	assert.notEqual(hashName('Christian Bayquen'), hashName('Someone Else'));
	assert.equal(seedFor('x', 3), (hashName('x') + 3) >>> 0);
});

test('grid is 7x7 and mirrored left to right', () => {
	const g = avatarGrid(seedFor('Christian Bayquen'));
	assert.equal(g.length, 7);
	for (const row of g) {
		assert.equal(row.length, 7);
		for (let i = 0; i < 3; i++) assert.equal(row[i], row[6 - i]);
	}
});

test('every seed keeps the eye gaps empty, the neck, and the shoulders', () => {
	for (let s = 0; s < 500; s++) {
		const g = avatarGrid(s * 2654435761);
		for (const [r, c] of EYES) assert.equal(g[r][c], false, `eye gap filled for seed ${s}`);
		assert.equal(g[2][1] && g[2][3] && g[2][5], true, 'face edge/nose missing');
		for (const c of [0, 1, 2, 4, 5, 6]) assert.equal(g[6][c], true, `shoulder ${c} missing for seed ${s}`);
	}
});
