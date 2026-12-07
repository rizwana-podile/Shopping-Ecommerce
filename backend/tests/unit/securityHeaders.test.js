const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { securityHeaders, getAllowedOrigins } = require('../../middleware/securityHeaders');

describe('ShopSphere security headers and CORS origins', () => {
  it('applies defensive security headers', () => {
    const headers = {};
    let nextCalled = false;
    securityHeaders({}, { setHeader: (k, v) => { headers[k] = v; } }, () => { nextCalled = true; });
    assert.equal(nextCalled, true);
    assert.equal(headers['X-Content-Type-Options'], 'nosniff');
    assert.equal(headers['X-Frame-Options'], 'DENY');
  });

  it('parses configured CORS_ORIGINS list cleanly', () => {
    assert.deepEqual(getAllowedOrigins('https://shop.example.com, https://admin.example.com'), [
      'https://shop.example.com',
      'https://admin.example.com'
    ]);
  });
});
