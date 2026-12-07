const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const {
  deleteAdminProduct,
  updateProductApproval,
  restockInventory,
  updateSellerStatus
} = require('../../controllers/adminController');
const { addSellerProduct, updateSellerProduct } = require('../../controllers/sellerController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere admin and seller validation', () => {
  let origProdSave, origUserSave, origProds, origUsers;

  beforeEach(() => {
    origProdSave = collections.products.save;
    origUserSave = collections.users.save;
    collections.products.save = () => {};
    collections.users.save = () => {};
    origProds = [...collections.products.items];
    origUsers = [...collections.users.items];
  });

  afterEach(() => {
    collections.products.items = origProds;
    collections.users.items = origUsers;
    collections.products.save = origProdSave;
    collections.users.save = origUserSave;
  });

  it('validates admin product deletion 404, approval enum, restock bounds, and seller status enum', async () => {
    const delRes = mockRes();
    await deleteAdminProduct({ params: { id: 'missing-prod' } }, delRes);
    assert.equal(delRes.statusCode, 404);

    const approvalRes = mockRes();
    await updateProductApproval({ params: { id: 'p-1' }, body: { status: 'hacked' } }, approvalRes);
    assert.equal(approvalRes.statusCode, 400);

    const negStockRes = mockRes();
    await restockInventory({ params: { id: 'p-1' }, body: { stock: -5 } }, negStockRes);
    assert.equal(negStockRes.statusCode, 400);

    const sellerStatusRes = mockRes();
    await updateSellerStatus({ params: { id: 's-1' }, body: { status: 'deleted' } }, sellerStatusRes);
    assert.equal(sellerStatusRes.statusCode, 400);
  });

  it('validates seller product title, positive price, and non-negative integer stock', async () => {
    const seller = { _id: 'sel-1', name: 'Seller', role: 'seller' };

    const missingTitle = mockRes();
    await addSellerProduct({ user: seller, body: { title: ' ', price: 100 } }, missingTitle);
    assert.equal(missingTitle.statusCode, 400);

    const badPrice = mockRes();
    await addSellerProduct({ user: seller, body: { title: 'Bag', price: 0 } }, badPrice);
    assert.equal(badPrice.statusCode, 400);

    const badStock = mockRes();
    await addSellerProduct({ user: seller, body: { title: 'Bag', price: 500, stock: -1 } }, badStock);
    assert.equal(badStock.statusCode, 400);

    collections.products.items.push({ _id: 'sel-p-1', sellerId: 'sel-1', title: 'Bag', price: 500, mrp: 1000, stock: 5 });
    const badUpdatePrice = mockRes();
    await updateSellerProduct({ user: seller, params: { id: 'sel-p-1' }, body: { price: -10 } }, badUpdatePrice);
    assert.equal(badUpdatePrice.statusCode, 400);
  });
});
