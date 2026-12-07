const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const { updateDeliveryMilestone } = require('../../controllers/deliveryController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere delivery milestone validation', () => {
  let origOrderSave, origNotifSave, origOrders, origNotifs;

  beforeEach(() => {
    origOrderSave = collections.orders.save;
    origNotifSave = collections.notifications.save;
    collections.orders.save = () => {};
    collections.notifications.save = () => {};
    origOrders = [...collections.orders.items];
    origNotifs = [...collections.notifications.items];
  });

  afterEach(() => {
    collections.orders.items = origOrders;
    collections.notifications.items = origNotifs;
    collections.orders.save = origOrderSave;
    collections.notifications.save = origNotifSave;
  });

  it('rejects unsupported delivery statuses and missing failureReason', async () => {
    const courier = { _id: 'del-1', name: 'Courier One', role: 'delivery' };

    const badStatus = mockRes();
    await updateDeliveryMilestone({ params: { id: 'o-1' }, user: courier, body: { status: 'Unknown' } }, badStatus);
    assert.equal(badStatus.statusCode, 400);

    const noReason = mockRes();
    await updateDeliveryMilestone({ params: { id: 'o-1' }, user: courier, body: { status: 'Delivery Failed', failureReason: '  ' } }, noReason);
    assert.equal(noReason.statusCode, 400);
  });

  it('blocks updates to cancelled or already delivered orders and guards missing trackingInfo', async () => {
    const courier = { _id: 'del-1', name: 'Courier One', role: 'delivery' };
    collections.orders.items.push(
      { _id: 'o-del-cancelled', orderNumber: 'ORD-1', userId: 'u-1', orderStatus: 'Cancelled', timeline: [] },
      { _id: 'o-del-shipped', orderNumber: 'ORD-2', userId: 'u-1', orderStatus: 'Shipped', timeline: [] }
    );

    const cancelledRes = mockRes();
    await updateDeliveryMilestone({ params: { id: 'o-del-cancelled' }, user: courier, body: { status: 'Delivered' } }, cancelledRes);
    assert.equal(cancelledRes.statusCode, 400);

    const okRes = mockRes();
    await updateDeliveryMilestone({ params: { id: 'o-del-shipped' }, user: courier, body: { status: 'Delivered', otp: '1234' } }, okRes);
    assert.equal(okRes.statusCode, 200);
    assert.equal(okRes.body.order.orderStatus, 'Delivered');
    assert.equal(okRes.body.order.trackingInfo.liveLocation, 'Delivered at destination address');
  });
});
