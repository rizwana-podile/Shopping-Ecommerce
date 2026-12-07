const { describe, it, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { collections } = require('../../config/db');
const { createTicket, replyToTicket } = require('../../controllers/supportController');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; }
  };
}

describe('ShopSphere support ticket validation and IDOR guard', () => {
  const createdIds = [];

  afterEach(() => {
    collections.tickets.items = collections.tickets.items.filter((t) => !createdIds.includes(t._id));
    createdIds.length = 0;
  });

  it('rejects whitespace-only subject/message and invalid priority on createTicket', async () => {
    const user = { _id: 'cust-1', name: 'Alice', email: 'alice@example.com', role: 'customer' };

    const blankRes = mockRes();
    await createTicket({ body: { subject: '   ', message: 'Help' }, user }, blankRes);
    assert.equal(blankRes.statusCode, 400);

    const badPriorityRes = mockRes();
    await createTicket({ body: { subject: 'Issue', message: 'Broken', priority: 'Critical' }, user }, badPriorityRes);
    assert.equal(badPriorityRes.statusCode, 400);
  });

  it('blocks non-owners from replying to another user ticket and rejects empty replies', async () => {
    collections.tickets.items.push({
      _id: 'tck-1',
      ticketNumber: 'TCK-100001',
      userId: 'cust-owner',
      status: 'Open',
      messages: []
    });
    createdIds.push('tck-1');

    const emptyReply = mockRes();
    await replyToTicket(
      { params: { id: 'tck-1' }, body: { message: '   ' }, user: { _id: 'cust-owner', name: 'Owner', role: 'customer' } },
      emptyReply
    );
    assert.equal(emptyReply.statusCode, 400);

    const idorReply = mockRes();
    await replyToTicket(
      { params: { id: 'tck-1' }, body: { message: 'Hijack' }, user: { _id: 'cust-attacker', name: 'Attacker', role: 'customer' } },
      idorReply
    );
    assert.equal(idorReply.statusCode, 403);
  });

  it('allows ticket owner and admin to reply and prevents non-admin status override', async () => {
    collections.tickets.items.push({
      _id: 'tck-2',
      ticketNumber: 'TCK-100002',
      userId: 'cust-owner',
      status: 'Waiting for Customer',
      messages: []
    });
    createdIds.push('tck-2');

    const ownerReply = mockRes();
    await replyToTicket(
      { params: { id: 'tck-2' }, body: { message: 'Still waiting', status: 'Resolved' }, user: { _id: 'cust-owner', name: 'Owner', role: 'customer' } },
      ownerReply
    );
    assert.equal(ownerReply.statusCode, 200);
    assert.equal(ownerReply.body.ticket.status, 'Open');

    const badAdminStatus = mockRes();
    await replyToTicket(
      { params: { id: 'tck-2' }, body: { message: 'Checking', status: 'InvalidStatus' }, user: { _id: 'admin-1', name: 'Admin', role: 'admin' } },
      badAdminStatus
    );
    assert.equal(badAdminStatus.statusCode, 400);
  });
});
