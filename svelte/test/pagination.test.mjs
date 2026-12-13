import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageItems, pageText, pageName } from '../pagination.js';

test('few pages show every number', () => {
	assert.deepEqual(pageItems(1, 3), [1, 2, 3]);
	assert.deepEqual(pageItems(3, 5), [1, 2, 3, 4, 5]);
});

test('gaps collapse to null, a single skipped page is shown', () => {
	assert.deepEqual(pageItems(1, 10), [1, 2, null, 10]);
	assert.deepEqual(pageItems(5, 10), [1, null, 4, 5, 6, null, 10]);
	assert.deepEqual(pageItems(10, 10), [1, null, 9, 10]);
	assert.deepEqual(pageItems(4, 10), [1, 2, 3, 4, 5, null, 10]);
});

test('siblings widens the window', () => {
	assert.deepEqual(pageItems(5, 9, 2), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
});

test('single page', () => {
	assert.deepEqual(pageItems(1, 1), [1]);
});

test('page button name starts with its visible text (WCAG 2.5.3)', () => {
	for (const p of [1, 2, 10, 128]) assert.ok(pageName(p).startsWith(pageText(p)));
	assert.equal(pageName(1), '01, page 1');
	assert.equal(pageName(12), '12, page 12');
});
