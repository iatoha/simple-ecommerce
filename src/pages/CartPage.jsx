import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTrash2,
} from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/formatters';

export default function CartPage() {
  const {
    cartItems,
    totalItems,
    subtotal,
    totalSavings,
    shippingFee,
    total,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-charcoal">
          <FiShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-serif text-3xl font-bold text-charcoal">
          Your Shopping Bag Is Empty
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Looks like you haven&apos;t added any menswear pieces yet. Explore our latest
          collections to build your wardrobe.
        </p>
        <Link
          to="/products"
          className="btn mt-7 border-0 bg-charcoal px-7 text-white hover:bg-neutral-800"
        >
          Continue Shopping
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-base-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-base-300 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Review Selection
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-charcoal">
              Shopping Bag ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </h1>
          </div>
          <button
            type="button"
            onClick={clearCart}
            className="btn btn-ghost btn-sm self-start text-xs text-neutral-500 hover:text-error sm:self-auto"
          >
            <FiTrash2 className="h-4 w-4" />
            Clear Bag
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cart Items List */}
          <div className="space-y-4 lg:col-span-2">
            {cartItems.map((item) => (
              <div
                key={item.cartItemId}
                className="flex flex-col gap-4 rounded-xl border border-base-300 bg-base-100 p-4 sm:flex-row sm:items-center"
              >
                <Link
                  to={`/products/${item.id}`}
                  className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-cream"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-olive">
                        {item.brand}
                      </p>
                      <Link
                        to={`/products/${item.id}`}
                        className="text-base font-semibold text-charcoal hover:text-olive"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="btn btn-ghost btn-xs btn-square text-neutral-400 hover:text-error"
                      aria-label={`Remove ${item.name}`}
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-1 flex flex-wrap gap-3 text-xs text-neutral-500">
                    <span>Size: {item.selectedSize}</span>
                    <span>&bull;</span>
                    <span>Color: {item.selectedColor}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    {/* Quantity controls */}
                    <div className="flex items-center rounded-lg border border-base-300">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity - 1)
                        }
                        className="btn btn-ghost btn-xs btn-square text-charcoal"
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        <FiMinus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[2rem] text-center text-sm font-semibold text-charcoal">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.stock}
                        className="btn btn-ghost btn-xs btn-square text-charcoal disabled:opacity-35"
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        <FiPlus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Line subtotal */}
                    <div className="text-right">
                      <p className="text-sm font-bold text-charcoal">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {formatCurrency(item.unitPrice)} each
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <aside className="rounded-2xl border border-base-300 bg-cream p-6 lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-serif text-xl font-bold text-charcoal">
              Order Summary
            </h2>

            <div className="mt-5 space-y-3 border-b border-base-300 pb-4 text-sm">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-medium text-charcoal">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-olive">
                  <span>Product Discounts</span>
                  <span className="font-medium">-{formatCurrency(totalSavings)}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-600">
                <span>Estimated Shipping</span>
                <span className="font-medium text-charcoal">
                  {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-base font-bold text-charcoal">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>

            {shippingFee > 0 && (
              <p className="mt-2 text-xs text-neutral-600">
                Add {formatCurrency(150 - subtotal)} more to unlock free shipping.
              </p>
            )}

            <div className="mt-6 space-y-3">
              <Link
                to="/checkout"
                className="btn w-full border-0 bg-charcoal text-white hover:bg-neutral-800"
              >
                Proceed to Checkout
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="btn btn-outline w-full border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-base-100 hover:text-charcoal"
              >
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
