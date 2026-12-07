const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const { createModel } = require('../../models/dataAdapter');

describe('ShopSphere dataAdapter safe $regex filtering', () => {
  it('handles unescaped regex characters in search queries without throwing', async () => {
    collections.products.items.push({ _id: 'rx-1', title: 'USB-C [Fast] Charger' });
    try {
      const Product = createModel('products', null);
      const found = await Product.find({ title: { $regex: '[Fast', $options: 'i' } });
      assert.equal(found.length, 1);
      assert.equal(found[0]._id, 'rx-1');
    } finally {
      collections.products.items = collections.products.items.filter((i) => i._id !== 'rx-1');
    }
  });
});
