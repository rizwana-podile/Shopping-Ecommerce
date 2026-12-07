const { describe, it, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const { requestReturn, getInvoice } = require('../../controllers/orderController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere order return & invoice authorization', () => {
  const createdIds = [];

  afterEach(() => {
    collections.orders.items = collections.orders.items.filter((o) => !createdIds.includes(o._id));
    createdIds.length = 0;
  });

  it('blocks non-owners from requesting a return or viewing an invoice (IDOR guard)', async () => {
    collections.orders.items.push({
      _id: 'ord-idor-1',
      orderNumber: 'ORD-900001',
      userId: 'user-owner',
      customerName: 'Owner',
      customerEmail: 'owner@example.com',
      orderStatus: 'Delivered',
      pricing: { total: 499 },
      items: [],
      timeline: []
    });
    createdIds.push('ord-idor-1');

    const retRes = mockRes();
    await requestReturn(
      { params: { id: 'ord-idor-1' }, body: { reason: 'Damaged' }, user: { _id: 'other-user', role: 'customer', name: 'Other' } },
      retRes
    );
    assert.equal(retRes.statusCode, 403);

    const invRes = mockRes();
    await getInvoice(
      { params: { id: 'ord-idor-1' }, user: { _id: 'other-user', role: 'customer', name: 'Other' } },
      invRes
    );
    assert.equal(invRes.statusCode, 403);
  });

  it('requires a return reason and allows the owner to view invoice and submit return', async () => {
    collections.orders.items.push({
      _id: 'ord-idor-2',
      orderNumber: 'ORD-900002',
      userId: 'user-owner',
      customerName: 'Owner',
      customerEmail: 'owner@example.com',
      orderStatus: 'Delivered',
      pricing: { total: 999 },
      items: [],
      timeline: []
    });
    createdIds.push('ord-idor-2');

    const emptyReasonRes = mockRes();
    await requestReturn(
      { params: { id: 'ord-idor-2' }, body: { reason: '   ' }, user: { _id: 'user-owner', role: 'customer', name: 'Owner' } },
      emptyReasonRes
    );
    assert.equal(emptyReasonRes.statusCode, 400);

    const invRes = mockRes();
    await getInvoice(
      { params: { id: 'ord-idor-2' }, user: { _id: 'user-owner', role: 'customer', name: 'Owner' } },
      invRes
    );
    assert.equal(invRes.statusCode, 200);
    assert.equal(invRes.body.invoice.invoiceNumber, 'INV-900002');
  });
});
