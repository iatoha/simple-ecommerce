/**
 * Calculate the final discounted price for a product.
 * @param {number} price - Original price in BDT (৳)
 * @param {number} discount - Discount percentage (0-100)
 * @returns {number} Final price rounded to 2 decimal places
 */
export function getDiscountedPrice(price, discount = 0) {
  if (!discount || discount <= 0) return Number(price.toFixed(2));
  const finalPrice = price * (1 - discount / 100);
  return Number(finalPrice.toFixed(2));
}

/**
 * Format a numeric value with the Bangladeshi Taka (BDT) sign (৳).
 * @param {number} amount
 * @returns {string}
 */
export function formatCurrency(amount) {
  const numeric = Number(amount) || 0;
  return `৳${numeric.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Generate a unique readable order confirmation ID.
 * Example: MH-2026-84921
 * @returns {string}
 */
export function generateOrderId() {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(10000 + Math.random() * 90000);
  return `MH-${year}-${randomDigits}`;
}
