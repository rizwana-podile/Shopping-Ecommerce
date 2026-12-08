import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCartQuantity, parseJsonSafe } from '../../../frontend/src/utils/cartValidation.js';

test('validateCartQuantity rejects non-integers, negatives, zero, NaN, and oversized values', () => {
  assert.deepEqual(validateCartQuantity(0), { valid: false, error: 'Quantity must be at least 1' });
  assert.deepEqual(validateCartQuantity(-2), { valid: false, error: 'Quantity must be at least 1' });
  assert.deepEqual(validateCartQuantity(1.5), { valid: false, error: 'Quantity must be a whole number' });
  assert.deepEqual(validateCartQuantity(Number.NaN), { valid: false, error: 'Quantity must be a whole number' });
  assert.deepEqual(validateCartQuantity(''), { valid: false, error: 'Quantity must be a whole number' });
  assert.deepEqual(validateCartQuantity(150), { valid: false, error: 'Quantity cannot exceed 99' });
  assert.deepEqual(validateCartQuantity('3'), { valid: true, quantity: 3 });
  assert.deepEqual(validateCartQuantity(5), { valid: true, quantity: 5 });
});

test('parseJsonSafe handles empty responses and invalid HTML/text payloads without throwing', async () => {
  const emptyRes = { text: async () => '' };
  assert.deepEqual(await parseJsonSafe(emptyRes), { ok: true, data: {} });

  const htmlRes = { text: async () => '<html><body>502 Bad Gateway</body></html>' };
  assert.deepEqual(await parseJsonSafe(htmlRes), { ok: false, data: null, parseError: true });

  const jsonRes = { text: async () => '{"success":true,"cart":{"items":[]}}' };
  assert.deepEqual(await parseJsonSafe(jsonRes), {
    ok: true,
    data: { success: true, cart: { items: [] } }
  });
});
