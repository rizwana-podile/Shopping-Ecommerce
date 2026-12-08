/**
 * Validate cart item quantities as finite positive integers within an upper bound.
 * @param {unknown} value
 * @param {{ min?: number, max?: number }} [bounds]
 * @returns {{ valid: boolean, quantity?: number, error?: string }}
 */
export function validateCartQuantity(value, { min = 1, max = 99 } = {}) {
  const numeric = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  if (typeof numeric !== 'number' || !Number.isFinite(numeric) || !Number.isInteger(numeric)) {
    return { valid: false, error: 'Quantity must be a whole number' };
  }
  if (numeric < min) {
    return { valid: false, error: `Quantity must be at least ${min}` };
  }
  if (numeric > max) {
    return { valid: false, error: `Quantity cannot exceed ${max}` };
  }
  return { valid: true, quantity: numeric };
}

/**
 * Safely parse a Fetch Response body as JSON without throwing SyntaxError on HTML/text error payloads.
 * @param {Response | { json?: () => Promise<any>, text?: () => Promise<string>, status?: number }} res
 * @returns {Promise<{ ok: boolean, data: any, parseError?: boolean }>}
 */
export async function parseJsonSafe(res) {
  if (!res) {
    return { ok: false, data: null, parseError: true };
  }
  try {
    if (typeof res.text === 'function') {
      const raw = await res.text();
      if (!raw || !raw.trim()) {
        return { ok: true, data: {} };
      }
      return { ok: true, data: JSON.parse(raw) };
    }
    if (typeof res.json === 'function') {
      return { ok: true, data: await res.json() };
    }
    return { ok: false, data: null, parseError: true };
  } catch {
    return { ok: false, data: null, parseError: true };
  }
}
