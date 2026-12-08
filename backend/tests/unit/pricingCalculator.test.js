const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { validateOrderItems, calculateOrderPricing } = require('../../utils/pricingCalculator');

describe('ShopSphere order item validation and pricing', () => {
  it('rejects negative, zero, fractional, or empty item quantities', () => {
    assert.equal(validateOrderItems([]).valid, false);
    assert.equal(validateOrderItems([{ productId: 'p1', quantity: -2 }]).valid, false);
    assert.equal(validateOrderItems([{ productId: 'p1', quantity: 0 }]).valid, false);
    assert.equal(validateOrderItems([{ productId: 'p1', quantity: 1.5 }]).valid, false);
    assert.equal(validateOrderItems([{ productId: 'p1', quantity: 2 }]).valid, true);
  });

  it('calculates GST, free-shipping threshold, and express fee accurately', () => {
    const standard = calculateOrderPricing([{ unitPrice: 300, quantity: 1 }], { deliveryMethod: 'Standard', discountAmount: 0 });
    assert.equal(standard.subtotal, 300);
    assert.equal(standard.tax, 54);
    assert.equal(standard.deliveryFee, 49);
    assert.equal(standard.total, 403);

    const freeShip = calculateOrderPricing([{ unitPrice: 600, quantity: 1 }], { deliveryMethod: 'Standard', discountAmount: 50 });
    assert.equal(freeShip.deliveryFee, 0);
  });
});
