const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { checkCodAvailability, createUpiIntent, verifyPayment } = require('../../controllers/paymentController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere payment controller input validation', () => {
  it('validates 6-digit numeric pincodes in checkCodAvailability', async () => {
    const nonNumeric = mockRes();
    await checkCodAvailability({ body: { pincode: 'abcdef' } }, nonNumeric);
    assert.equal(nonNumeric.statusCode, 400);

    const shortPin = mockRes();
    await checkCodAvailability({ body: { pincode: '40001' } }, shortPin);
    assert.equal(shortPin.statusCode, 400);

    const validPin = mockRes();
    await checkCodAvailability({ body: { pincode: '400064' } }, validPin);
    assert.equal(validPin.statusCode, 200);
    assert.equal(validPin.body.available, true);
  });

  it('requires a positive finite amount in createUpiIntent', async () => {
    for (const badAmount of [undefined, 0, -50, 'abc']) {
      const res = mockRes();
      await createUpiIntent({ body: { amount: badAmount } }, res);
      assert.equal(res.statusCode, 400);
    }

    const okRes = mockRes();
    await createUpiIntent({ body: { amount: 499, orderRef: 'SPH_TEST' } }, okRes);
    assert.equal(okRes.statusCode, 200);
    assert.match(okRes.body.upiString, /am=499/);
  });

  it('validates payment method and amount in verifyPayment without crashing', async () => {
    const missingMethod = mockRes();
    await verifyPayment({ body: { amount: 100 } }, missingMethod);
    assert.equal(missingMethod.statusCode, 400);

    const invalidMethod = mockRes();
    await verifyPayment({ body: { method: 'Crypto', amount: 100 } }, invalidMethod);
    assert.equal(invalidMethod.statusCode, 400);

    const badAmount = mockRes();
    await verifyPayment({ body: { method: 'UPI', amount: -10 } }, badAmount);
    assert.equal(badAmount.statusCode, 400);

    const okRes = mockRes();
    await verifyPayment({ body: { method: 'Card', amount: 1299 } }, okRes);
    assert.equal(okRes.statusCode, 200);
    assert.match(okRes.body.transactionId, /^TXN_CARD_/);
  });
});
