const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { app } = require('../../server');

function invokeApp(method, url) {
  return new Promise((resolve) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = url;
    req.headers = { host: 'localhost' };
    req.socket = { remoteAddress: '127.0.0.1' };
    const chunks = [];
    const headers = {};
    const res = new EventEmitter();
    res.statusCode = 200;
    res.setHeader = (k, v) => { headers[k.toLowerCase()] = v; };
    res.getHeader = (k) => headers[k.toLowerCase()];
    res.removeHeader = (k) => { delete headers[k.toLowerCase()]; };
    res.writeHead = (c, h = {}) => { res.statusCode = c; Object.entries(h).forEach(([k, v]) => res.setHeader(k, v)); };
    res.write = (c) => { chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(String(c))); };
    res.end = (c) => {
      if (c) res.write(c);
      const raw = Buffer.concat(chunks).toString('utf8');
      resolve({ statusCode: res.statusCode, body: raw ? JSON.parse(raw) : null });
    };
    app(req, res);
  });
}

describe('ShopSphere Express app', () => {
  it('serves GET /api/health without starting HTTP listener on import', async () => {
    const res = await invokeApp('GET', '/api/health');
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.status, 'online');
  });
});
