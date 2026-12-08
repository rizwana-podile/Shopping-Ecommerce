const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const cardPath = path.resolve(__dirname, '../../../frontend/src/components/common/ProductCard.jsx');

test('ProductCard stacks Deal and Discount badges without overlapping and includes ARIA attributes', () => {
  const src = fs.readFileSync(cardPath, 'utf8');
  assert.match(src, /flex flex-col items-start gap-1/);
  assert.match(src, /aria-pressed=\{inWishlist\}/);
  assert.match(src, /aria-label=\{inWishlist \?/);
  assert.match(src, /aria-label=\{product\.stock <= 0 \?/);
});
