/**
 * Safe LocalStorage wrapper helpers to prevent runtime crashes in
 * restricted environments or when stored JSON becomes corrupted.
 */

export const CART_STORAGE_KEY = 'menzhub_cart_v1';
export const ORDERS_STORAGE_KEY = 'menzhub_orders_v1';

/**
 * Read and parse JSON data from LocalStorage.
 * @template T
 * @param {string} key
 * @param {T} fallback
 * @returns {T}
 */
export function readFromStorage(key, fallback) {
  try {
    const rawValue = window.localStorage.getItem(key);
    if (!rawValue) return fallback;
    const parsed = JSON.parse(rawValue);
    return parsed ?? fallback;
  } catch (error) {
    console.warn(`Failed to read "${key}" from LocalStorage:`, error);
    return fallback;
  }
}

/**
 * Serialize and persist data to LocalStorage.
 * @param {string} key
 * @param {unknown} value
 */
export function writeToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Failed to write "${key}" to LocalStorage:`, error);
  }
}
