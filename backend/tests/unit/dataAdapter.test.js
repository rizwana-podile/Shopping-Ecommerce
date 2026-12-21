const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { safeRegexTest, createModel } = require('../../models/dataAdapter');
const { collections } = require('../../config/db');

describe('dataAdapter safety helpers', () => {
  it('handles malformed regex syntax gracefully without throwing', () => {
    assert.equal(safeRegexTest('[unclosed', 'i', 'sample [unclosed text'), true);
    assert.equal(safeRegexTest('laptop', 'invalid-flags', 'Gaming Laptop'), true);
  });

  it('clamps negative skip and sorts null values predictably', async () => {
    const orig = collections.products.items;
    collections.products.items = [
      { _id: '1', name: 'A', price: undefined },
      { _id: '2', name: 'B', price: 20 },
      { _id: '3', name: 'C', price: 10 }
    ];
    try {
      const model = createModel('products', null);
      const res = await model.find({}, { skip: -5, sort: { price: 1 } });
      assert.equal(res.length, 3);
      assert.equal(res[1].price, 10);
      assert.equal(res[2].price, 20);
    } finally {
      collections.products.items = orig;
    }
  });
});
