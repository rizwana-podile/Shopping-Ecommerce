const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { authorize } = require('../../middleware/auth');

function mkRes() {
  return { statusCode: 200, body: null, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } };
}

describe('ShopSphere authorize RBAC middleware', () => {
  it('rejects unauthenticated requests with 403', () => {
    const res = mkRes();
    let called = false;
    authorize('admin')({}, res, () => { called = true; });
    assert.equal(called, false);
    assert.equal(res.statusCode, 403);
  });

  it('permits allowed roles and blocks unauthorized roles', () => {
    let sellerOk = false;
    authorize('admin', 'seller')({ user: { role: 'seller' } }, mkRes(), () => { sellerOk = true; });
    assert.equal(sellerOk, true);

    const custRes = mkRes();
    let custOk = false;
    authorize('admin')({ user: { role: 'customer' } }, custRes, () => { custOk = true; });
    assert.equal(custOk, false);
    assert.equal(custRes.statusCode, 403);
  });
});
