const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const { getProducts, addReview } = require('../../controllers/productController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere product pagination and review validation', () => {
  let origProdSave, origRevSave, origProds, origRevs;

  beforeEach(() => {
    origProdSave = collections.products.save;
    origRevSave = collections.reviews.save;
    collections.products.save = () => {};
    collections.reviews.save = () => {};
    origProds = [...collections.products.items];
    origRevs = [...collections.reviews.items];
  });

  afterEach(() => {
    collections.products.items = origProds;
    collections.reviews.items = origRevs;
    collections.products.save = origProdSave;
    collections.reviews.save = origRevSave;
  });

  it('clamps negative page and limit in getProducts and ignores NaN price filters', async () => {
    const res = mockRes();
    await getProducts({ query: { page: '-3', limit: '-5', minPrice: 'abc' } }, res);
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.currentPage, 1);
    assert.ok(res.body.products.length <= 1);
  });

  it('rejects out-of-range review ratings and blank comments in addReview', async () => {
    collections.products.items.push({ _id: 'prod-rev-1', title: 'Test Jacket', approvalStatus: 'approved', rating: 0, numReviews: 0 });
    const user = { _id: 'u-rev-1', name: 'Reviewer' };

    for (const badRating of [0, 6, 'bad', undefined]) {
      const res = mockRes();
      await addReview({ params: { id: 'prod-rev-1' }, user, body: { rating: badRating, comment: 'Good' } }, res);
      assert.equal(res.statusCode, 400);
    }

    const blankComment = mockRes();
    await addReview({ params: { id: 'prod-rev-1' }, user, body: { rating: 5, comment: '   ' } }, blankComment);
    assert.equal(blankComment.statusCode, 400);

    const validRes = mockRes();
    await addReview({ params: { id: 'prod-rev-1' }, user, body: { rating: 4, comment: 'Great fit' } }, validRes);
    assert.equal(validRes.statusCode, 201);
    assert.equal(validRes.body.review.rating, 4);
  });
});
