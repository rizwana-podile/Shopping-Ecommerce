const { describe, it, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { extractBearerToken, getJwtSecret, authorize } = require('../../middleware/auth');

describe('auth middleware hardening', () => {
  const origEnv = process.env.NODE_ENV;
  const origSecret = process.env.JWT_SECRET;

  afterEach(() => {
    process.env.NODE_ENV = origEnv;
    if (origSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = origSecret;
  });

  it('parses valid Bearer headers and rejects malformed headers', () => {
    assert.equal(extractBearerToken('Bearer abc.def.ghi'), 'abc.def.ghi');
    assert.equal(extractBearerToken('Basic abc'), null);
    assert.equal(extractBearerToken('Bearer '), null);
    assert.equal(extractBearerToken('Bearer a b'), null);
    assert.equal(extractBearerToken(undefined), null);
  });

  it('throws in production when JWT_SECRET is missing', () => {
    process.env.NODE_ENV = 'production';
    delete process.env.JWT_SECRET;
    assert.throws(() => getJwtSecret(), /JWT_SECRET/);
  });

  it('returns 403 when user role is missing or unauthorized', () => {
    let statusCode = 200;
    const res = { status: (c) => { statusCode = c; return res; }, json: () => res };
    authorize('admin')({ user: { role: 'customer' } }, res, () => { throw new Error('Should not call next'); });
    assert.equal(statusCode, 403);
  });
});
