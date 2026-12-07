const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const { addToWishlist, moveToCart } = require('../../controllers/wishlistController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere wishlist validation and moveToCart guards', () => {
  let origCartSave, origWishSave, origCarts, origWishes, origProducts;

  beforeEach(() => {
    origCartSave = collections.carts.save;
    origWishSave = collections.wishlists.save;
    collections.carts.save = () => {};
    collections.wishlists.save = () => {};
    origCarts = [...collections.carts.items];
    origWishes = [...collections.wishlists.items];
    origProducts = [...collections.products.items];
  });

  afterEach(() => {
    collections.carts.items = origCarts;
    collections.wishlists.items = origWishes;
    collections.products.items = origProducts;
    collections.carts.save = origCartSave;
    collections.wishlists.save = origWishSave;
  });

  it('rejects missing productId in addToWishlist and moveToCart', async () => {
    const user = { _id: 'u-wish-1' };
    const addRes = mockRes();
    await addToWishlist({ user, body: {} }, addRes);
    assert.equal(addRes.statusCode, 400);

    const moveRes = mockRes();
    await moveToCart({ user, body: {} }, moveRes);
    assert.equal(moveRes.statusCode, 400);
  });

  it('handles products with undefined images/sizes/colors in moveToCart', async () => {
    collections.products.items.push({
      _id: 'p-wish-minimal',
      title: 'Minimal Product',
      price: 299,
      mrp: 399,
      discount: 25,
      stock: 5
    });
    collections.wishlists.items.push({
      _id: 'w-1',
      userId: 'u-wish-1',
      products: [{ productId: 'p-wish-minimal' }]
    });

    const res = mockRes();
    await moveToCart({ user: { _id: 'u-wish-1' }, body: { productId: 'p-wish-minimal' } }, res);
    assert.equal(res.statusCode, 200);
    const cart = collections.carts.items.find((c) => c.userId === 'u-wish-1');
    assert.equal(cart.items.length, 1);
    assert.equal(cart.items[0].size, 'Standard');
    assert.equal(cart.items[0].color, 'Default');
    assert.equal(cart.items[0].image, '');
  });

  it('prevents moveToCart from exceeding product stock when item already in cart', async () => {
    collections.products.items.push({
      _id: 'p-wish-cap',
      title: 'Limited Item',
      price: 500,
      mrp: 500,
      discount: 0,
      stock: 1,
      sizes: ['M'],
      colors: ['Black'],
      images: []
    });
    collections.carts.items.push({
      _id: 'c-cap',
      userId: 'u-wish-2',
      items: [{ productId: 'p-wish-cap', size: 'M', color: 'Black', quantity: 1 }],
      couponCode: ''
    });

    const res = mockRes();
    await moveToCart({ user: { _id: 'u-wish-2' }, body: { productId: 'p-wish-cap' } }, res);
    assert.equal(res.statusCode, 400);
    assert.match(res.body.message, /stock/i);
  });
});
