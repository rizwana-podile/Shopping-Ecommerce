const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const { addToCart, updateQuantity, applyCoupon } = require('../../controllers/cartController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere cart quantity and coupon validation', () => {
  let origCartSave;
  let origCartItems;
  let origCoupons;
  let origProducts;

  beforeEach(() => {
    origCartSave = collections.carts.save;
    collections.carts.save = () => {};
    origCartItems = [...collections.carts.items];
    origCoupons = [...collections.coupons.items];
    origProducts = [...collections.products.items];
  });

  afterEach(() => {
    collections.carts.items = origCartItems;
    collections.carts.save = origCartSave;
    collections.coupons.items = origCoupons;
    collections.products.items = origProducts;
  });

  it('rejects missing productId and non-positive or fractional quantities in addToCart', async () => {
    const user = { _id: 'u-cart-1' };

    const missingId = mockRes();
    await addToCart({ user, body: { quantity: 1 } }, missingId);
    assert.equal(missingId.statusCode, 400);

    for (const badQty of [0, -2, 1.5, 'abc']) {
      const res = mockRes();
      await addToCart({ user, body: { productId: 'p-1', quantity: badQty } }, res);
      assert.equal(res.statusCode, 400);
    }
  });

  it('rejects negative, NaN, or fractional quantities in updateQuantity', async () => {
    collections.products.items.push({ _id: 'p-cart-1', title: 'Shirt', price: 500, mrp: 800, stock: 10 });
    collections.carts.items.push({
      _id: 'cart-1',
      userId: 'u-cart-1',
      items: [{ productId: 'p-cart-1', size: 'M', color: 'Blue', price: 500, mrp: 800, quantity: 2 }],
      couponCode: ''
    });

    for (const badQty of [-1, 2.5, 'bad']) {
      const res = mockRes();
      await updateQuantity(
        { user: { _id: 'u-cart-1' }, body: { productId: 'p-cart-1', size: 'M', color: 'Blue', quantity: badQty } },
        res
      );
      assert.equal(res.statusCode, 400);
    }
  });

  it('returns an explicit expired message when applying an expired coupon', async () => {
    collections.coupons.items.push({
      _id: 'cpn-exp',
      code: 'EXPIRED10',
      isActive: true,
      discountType: 'percentage',
      discountValue: 10,
      minOrderValue: 100,
      expiryDate: new Date(Date.now() - 86400000).toISOString()
    });
    collections.carts.items.push({
      _id: 'cart-2',
      userId: 'u-cart-2',
      items: [{ productId: 'p-cart-1', price: 500, mrp: 500, quantity: 1 }],
      couponCode: ''
    });

    const res = mockRes();
    await applyCoupon({ user: { _id: 'u-cart-2' }, body: { couponCode: 'EXPIRED10' } }, res);
    assert.equal(res.statusCode, 400);
    assert.match(res.body.message, /expired/i);
  });
});
