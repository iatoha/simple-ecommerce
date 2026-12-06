import { useEffect, useMemo, useState } from 'react';
import { getDiscountedPrice } from '../utils/formatters';
import {
  CART_STORAGE_KEY,
  readFromStorage,
  writeToStorage,
} from '../utils/storage';
import { CartContext } from './cartContextObject';

/**
 * Provides global shopping cart state and actions across the entire Menzhub app.
 *
 * LocalStorage Synchronization Architecture:
 * 1. Initial Hydration: On first mount, `useState` reads saved cart items from
 *    LocalStorage using a lazy initializer (`readFromStorage`). This avoids an
 *    initial empty-array render overwriting persisted browser data before it loads.
 * 2. Automatic Persistence: Whenever `cartItems` changes (add, remove, increment,
 *    decrement, or clear), the `useEffect` hook below automatically serializes and
 *    writes the updated array back to `window.localStorage`.
 * 3. Cross-Tab Synchronization: A second `useEffect` subscribes to the browser's
 *    `storage` event so cart updates in another open tab stay synchronized in real time.
 */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = readFromStorage(CART_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [toastMessage, setToastMessage] = useState('');

  // Persist every cart mutation to LocalStorage automatically.
  useEffect(() => {
    writeToStorage(CART_STORAGE_KEY, cartItems);
  }, [cartItems]);

  // Keep state synchronized if LocalStorage is modified from another browser tab.
  useEffect(() => {
    function handleStorageSync(event) {
      if (event.key === CART_STORAGE_KEY) {
        const updatedCart = readFromStorage(CART_STORAGE_KEY, []);
        setCartItems(Array.isArray(updatedCart) ? updatedCart : []);
      }
    }

    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  // Automatically clear transient cart feedback toast after 2.5 seconds.
  useEffect(() => {
    if (!toastMessage) return;
    const timerId = window.setTimeout(() => setToastMessage(''), 2500);
    return () => window.clearTimeout(timerId);
  }, [toastMessage]);

  /**
   * Add a product to the cart or increase quantity if the exact product variant
   * (product id + size + color) already exists in the cart.
   */
  function addToCart(product, options = {}) {
    const selectedSize = options.size || product.sizes?.[0] || 'One Size';
    const selectedColor = options.color || product.colors?.[0] || 'Standard';
    const quantityToAdd = Math.max(1, Number(options.quantity) || 1);
    const cartItemId = `${product.id}-${selectedSize}-${selectedColor}`;

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.cartItemId === cartItemId);

      if (existingItem) {
        return prevItems.map((item) =>
          item.cartItemId === cartItemId
            ? {
                ...item,
                quantity: Math.min(product.stock, item.quantity + quantityToAdd),
              }
            : item
        );
      }

      const unitPrice = getDiscountedPrice(product.price, product.discount);

      return [
        ...prevItems,
        {
          cartItemId,
          id: product.id,
          name: product.name,
          brand: product.brand,
          category: product.category,
          image: product.image,
          price: product.price,
          discount: product.discount,
          unitPrice,
          selectedSize,
          selectedColor,
          stock: product.stock,
          quantity: Math.min(product.stock, quantityToAdd),
        },
      ];
    });

    setToastMessage(`Added "${product.name}" to your bag.`);
  }

  /**
   * Update quantity for a specific cart item while keeping it within [1, stock].
   */
  function updateQuantity(cartItemId, nextQuantity) {
    if (nextQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: Math.min(item.stock, nextQuantity) }
          : item
      )
    );
  }

  /**
   * Remove an item completely from the cart.
   */
  function removeFromCart(cartItemId) {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.cartItemId !== cartItemId)
    );
  }

  /**
   * Clear all items from the cart (e.g., after completing checkout).
   */
  function clearCart() {
    setCartItems([]);
  }

  // Derive totals automatically whenever cartItems updates.
  const cartSummary = useMemo(() => {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const originalTotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const totalSavings = Number((originalTotal - subtotal).toFixed(2));
    // Free standard shipping on orders over ৳150; otherwise flat ৳12 fee.
    const shippingFee = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 12;
    const total = Number((subtotal + shippingFee).toFixed(2));

    return {
      totalItems,
      subtotal: Number(subtotal.toFixed(2)),
      totalSavings,
      shippingFee,
      total,
    };
  }, [cartItems]);

  const value = {
    cartItems,
    ...cartSummary,
    toastMessage,
    setToastMessage,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
