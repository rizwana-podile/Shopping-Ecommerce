const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const { JsonCollection } = require('../../config/db');

describe('JsonCollection atomic persistence', () => {
  const colName = `__unit_test_${process.pid}`;
  const col = new JsonCollection(colName);

  after(() => {
    if (fs.existsSync(col.filePath)) fs.unlinkSync(col.filePath);
  });

  it('generates crypto hex IDs and performs CRUD atomically', () => {
    const created = col.create({ name: 'Widget', price: 99 });
    assert.match(created._id, /^doc_[a-f0-9]{16}$/);
    assert.equal(col.findById(created._id).name, 'Widget');

    const updated = col.findByIdAndUpdate(created._id, { price: 120 });
    assert.equal(updated.price, 120);

    const deleted = col.findByIdAndDelete(created._id);
    assert.equal(deleted._id, created._id);
    assert.equal(col.findById(created._id), null);
  });
});
