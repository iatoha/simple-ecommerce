import { useContext } from 'react';
import { CartContext } from '../context/cartContextObject';

/**
 * Custom hook to access Menzhub's global CartContext safely.
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
