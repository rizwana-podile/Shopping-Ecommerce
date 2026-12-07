const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { register } = require('../../controllers/authController');

function mockRes() {
  return { statusCode: 200, body: null, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } };
}

describe('ShopSphere registration role guard', () => {
  it('blocks self-registration with privileged admin or delivery roles', async () => {
    const adminRes = mockRes();
    await register({ body: { name: 'Attacker', email: 'a@x.com', password: 'Password123', role: 'admin' } }, adminRes);
    assert.equal(adminRes.statusCode, 403);

    const deliveryRes = mockRes();
    await register({ body: { name: 'FakeDriver', email: 'd@x.com', password: 'Password123', role: 'delivery' } }, deliveryRes);
    assert.equal(deliveryRes.statusCode, 403);
  });
});
