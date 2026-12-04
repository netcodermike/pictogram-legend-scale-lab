import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCounts, pictogram } from './app.mjs';

test('partial symbols preserve original counts, including zero', () => {
  const [first, second] = pictogram(parseCounts('Glass, 17\nShells, 0'), 4, 'partial');
  assert.deepEqual(first, { label: 'Glass', count: 17, full: 4, fraction: .25, shown: 17, hidden: 0 });
  assert.equal(second.shown, 0);
});

test('whole-only mode omits a visible remainder', () => {
  assert.deepEqual(pictogram(parseCounts('A, 7\nB, 8'), 4, 'whole').map(row => [row.shown, row.hidden]), [[4, 3], [8, 0]]);
});

test('rejects invalid rows, repeated labels, and crowded scales', () => {
  assert.throws(() => parseCounts('A, 2\na, 4'), RangeError);
  assert.throws(() => parseCounts('A, -1\nB, 4'), RangeError);
  assert.throws(() => pictogram(parseCounts('A, 25\nB, 0'), 1, 'partial'), RangeError);
});
