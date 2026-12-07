/**
 * Validate order line-item quantities and compute server-side order pricing.
 */
function validateOrderItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return { valid: false, message: 'No items in order' };
  }
  for (const item of items) {
    const qty = Number(item && item.quantity);
    if (!item || !item.productId || !Number.isInteger(qty) || qty < 1 || qty > 100) {
      return { valid: false, message: 'Each order item must have a valid productId and integer quantity between 1 and 100' };
    }
  }
  return { valid: true };
}

function calculateOrderPricing(pricedItems, { deliveryMethod = 'Standard', discountAmount = 0 } = {}) {
  const subtotal = pricedItems.reduce((sum, item) => {
    const price = Math.max(0, Number(item.unitPrice) || 0);
    const qty = Math.max(0, Number(item.quantity) || 0);
    return sum + price * qty;
  }, 0);

  const safeDiscount = Math.min(Math.max(0, Number(discountAmount) || 0), subtotal);
  const taxable = Math.max(0, subtotal - safeDiscount);
  const tax = Math.round(taxable * 0.18 * 100) / 100;
  const deliveryFee = deliveryMethod === 'Express' ? 99 : (taxable >= 499 || taxable === 0 ? 0 : 49);
  const total = Math.round((taxable + tax + deliveryFee) * 100) / 100;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount: Math.round(safeDiscount * 100) / 100,
    tax,
    deliveryFee,
    total
  };
}

module.exports = { validateOrderItems, calculateOrderPricing };
