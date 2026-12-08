const test = require('node:test');
const assert = require('node:assert/strict');
const {
  createNotification,
  normalizeNotificationPayload,
} = require('../../services/notificationService');
const Notification = require('../../models/Notification');

test('normalizeNotificationPayload rejects blank userId, title, or message', () => {
  assert.equal(normalizeNotificationPayload({ userId: '', title: 'Hi', message: 'Body' }), null);
  assert.equal(normalizeNotificationPayload({ userId: 'u1', title: '   ', message: 'Body' }), null);
  assert.equal(normalizeNotificationPayload({ userId: 'u1', title: 'Hi', message: '' }), null);
});

test('normalizeNotificationPayload enforces type allowlist and sanitizes metadata', () => {
  const payload = normalizeNotificationPayload({
    userId: '  u123 ',
    title: '  Order Shipped  ',
    message: '  Your order is on the way.  ',
    type: 'INVALID_TYPE',
    metadata: ['not', 'an', 'object']
  });
  assert.equal(payload.userId, 'u123');
  assert.equal(payload.title, 'Order Shipped');
  assert.equal(payload.message, 'Your order is on the way.');
  assert.equal(payload.type, 'system');
  assert.deepEqual(payload.metadata, {});
});

test('createNotification delegates validated payload to Notification.create', async () => {
  let saved = null;
  const origCreate = Notification.create;
  Notification.create = async (doc) => {
    saved = doc;
    return { _id: 'n1', ...doc };
  };
  try {
    const res = await createNotification({
      userId: 'u42',
      title: 'Payment Confirmed',
      message: 'We received your payment.',
      type: 'order',
      link: '/orders/99'
    });
    assert.equal(res._id, 'n1');
    assert.equal(saved.type, 'order');
    assert.equal(saved.read, false);
  } finally {
    Notification.create = origCreate;
  }
});
