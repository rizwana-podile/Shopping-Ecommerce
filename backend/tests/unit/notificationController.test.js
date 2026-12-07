const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const { markAsRead, deleteNotification } = require('../../controllers/notificationController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere notification ownership and 404 guards', () => {
  let origSave, origItems;

  beforeEach(() => {
    origSave = collections.notifications.save;
    collections.notifications.save = () => {};
    origItems = [...collections.notifications.items];
  });

  afterEach(() => {
    collections.notifications.items = origItems;
    collections.notifications.save = origSave;
  });

  it('returns 404 when notification does not exist', async () => {
    const user = { _id: 'u-notif-1', role: 'customer' };

    const readRes = mockRes();
    await markAsRead({ params: { id: 'missing-notif' }, user }, readRes);
    assert.equal(readRes.statusCode, 404);

    const delRes = mockRes();
    await deleteNotification({ params: { id: 'missing-notif' }, user }, delRes);
    assert.equal(delRes.statusCode, 404);
  });

  it('blocks non-owners from marking read or deleting another user notification', async () => {
    collections.notifications.items.push({
      _id: 'notif-own-1',
      userId: 'u-owner',
      title: 'Order Update',
      read: false
    });

    const otherUser = { _id: 'u-attacker', role: 'customer' };

    const readRes = mockRes();
    await markAsRead({ params: { id: 'notif-own-1' }, user: otherUser }, readRes);
    assert.equal(readRes.statusCode, 403);

    const delRes = mockRes();
    await deleteNotification({ params: { id: 'notif-own-1' }, user: otherUser }, delRes);
    assert.equal(delRes.statusCode, 403);
  });

  it('allows notification owner to mark read and delete', async () => {
    collections.notifications.items.push({
      _id: 'notif-own-2',
      userId: 'u-owner',
      title: 'Deal Alert',
      read: false
    });
    const owner = { _id: 'u-owner', role: 'customer' };

    const readRes = mockRes();
    await markAsRead({ params: { id: 'notif-own-2' }, user: owner }, readRes);
    assert.equal(readRes.statusCode, 200);
    assert.equal(readRes.body.notification.read, true);

    const delRes = mockRes();
    await deleteNotification({ params: { id: 'notif-own-2' }, user: owner }, delRes);
    assert.equal(delRes.statusCode, 200);
  });
});
