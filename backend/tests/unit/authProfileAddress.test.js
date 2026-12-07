const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const { updateProfile, addAddress, deleteAddress, setDefaultAddress } = require('../../controllers/authController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere profile and address validation', () => {
  let origSave, origUsers;

  beforeEach(() => {
    origSave = collections.users.save;
    collections.users.save = () => {};
    origUsers = [...collections.users.items];
    collections.users.items.push({
      _id: 'u-prof-1',
      name: 'Jane Doe',
      phone: '9999999999',
      addresses: [{ _id: 'addr-1', fullName: 'Jane Doe', pincode: '400001', isDefault: true }]
    });
  });

  afterEach(() => {
    collections.users.items = origUsers;
    collections.users.save = origSave;
  });

  it('preserves existing fields and rejects blank names in updateProfile', async () => {
    const blankRes = mockRes();
    await updateProfile({ user: { _id: 'u-prof-1' }, body: { name: '   ' } }, blankRes);
    assert.equal(blankRes.statusCode, 400);

    const partialRes = mockRes();
    await updateProfile({ user: { _id: 'u-prof-1' }, body: { phone: '8888888888' } }, partialRes);
    assert.equal(partialRes.statusCode, 200);
    assert.equal(partialRes.body.user.name, 'Jane Doe');
    assert.equal(partialRes.body.user.phone, '8888888888');
  });

  it('validates required address fields and protects generated address _id', async () => {
    const badPin = mockRes();
    await addAddress({ user: { _id: 'u-prof-1' }, body: { fullName: 'Jane', pincode: '1234' } }, badPin);
    assert.equal(badPin.statusCode, 400);

    const okRes = mockRes();
    await addAddress({ user: { _id: 'u-prof-1' }, body: { _id: 'forced-id', fullName: 'Jane', pincode: '400064' } }, okRes);
    assert.equal(okRes.statusCode, 200);
    assert.equal(okRes.body.addresses.length, 2);
    assert.notEqual(okRes.body.addresses[1]._id, 'forced-id');
  });

  it('returns 404 for unknown address ids in deleteAddress and setDefaultAddress', async () => {
    const delRes = mockRes();
    await deleteAddress({ user: { _id: 'u-prof-1' }, params: { id: 'nonexistent' } }, delRes);
    assert.equal(delRes.statusCode, 404);

    const defRes = mockRes();
    await setDefaultAddress({ user: { _id: 'u-prof-1' }, params: { id: 'nonexistent' } }, defRes);
    assert.equal(defRes.statusCode, 404);
  });
});
