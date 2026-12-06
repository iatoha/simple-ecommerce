import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheckCircle,
  FiLock,
  FiShoppingBag,
} from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { formatCurrency, generateOrderId } from '../utils/formatters';
import { ORDERS_STORAGE_KEY, readFromStorage, writeToStorage } from '../utils/storage';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  paymentMethod: 'Cash on Delivery',
};

export default function CheckoutPage() {
  const { cartItems, subtotal, shippingFee, total, clearCart } = useCart();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  function validateForm() {
    const nextErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }

    if (!formData.address.trim() || formData.address.trim().length < 5) {
      nextErrors.address = 'Please enter your street delivery address.';
    }

    if (!formData.city.trim()) {
      nextErrors.city = 'City is required.';
    }

    if (!formData.postalCode.trim() || formData.postalCode.trim().length < 3) {
      nextErrors.postalCode = 'Please enter a valid postal code.';
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handlePlaceOrder(event) {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderRecord = {
      orderId: generateOrderId(),
      createdAt: new Date().toISOString(),
      customer: { ...formData },
      items: cartItems,
      subtotal,
      shippingFee,
      total,
    };

    // Save a lightweight order history record locally for demonstration purposes.
    const previousOrders = readFromStorage(ORDERS_STORAGE_KEY, []);
    writeToStorage(
      ORDERS_STORAGE_KEY,
      Array.isArray(previousOrders) ? [orderRecord, ...previousOrders] : [orderRecord]
    );

    setConfirmedOrder(orderRecord);
    clearCart();
  }

  // Order Confirmation State
  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-base-300 bg-cream p-8 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-olive text-white">
            <FiCheckCircle className="h-8 w-8" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Order Confirmed
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-charcoal">
            Thank You, {confirmedOrder.customer.fullName}!
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Your order has been placed via{' '}
            <span className="font-semibold text-charcoal">
              {confirmedOrder.customer.paymentMethod}
            </span>
            . A confirmation summary has been generated below.
          </p>

          <div className="mt-6 inline-block rounded-xl border border-base-300 bg-base-100 px-6 py-3">
            <p className="text-xs uppercase tracking-wider text-neutral-500">Order ID</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-charcoal">
              {confirmedOrder.orderId}
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-base-300 bg-base-100 p-5 text-left text-sm">
            <h2 className="font-semibold text-charcoal">Delivery &amp; Summary</h2>
            <p className="mt-1 text-neutral-600">
              {confirmedOrder.customer.address}, {confirmedOrder.customer.city}{' '}
              {confirmedOrder.customer.postalCode}
            </p>
            <p className="text-neutral-600">
              {confirmedOrder.customer.email} &bull; {confirmedOrder.customer.phone}
            </p>

            <div className="mt-4 space-y-2 border-t border-base-300 pt-3">
              {confirmedOrder.items.map((item) => (
                <div key={item.cartItemId} className="flex justify-between">
                  <span className="text-neutral-700">
                    {item.name} ({item.selectedSize}) &times; {item.quantity}
                  </span>
                  <span className="font-medium text-charcoal">
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between border-t border-base-300 pt-2 font-bold text-charcoal">
                <span>Total Due on Delivery</span>
                <span>{formatCurrency(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/products"
              className="btn border-0 bg-charcoal px-7 text-white hover:bg-neutral-800"
            >
              Continue Shopping
              <FiArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              className="btn btn-outline border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-base-100 hover:text-charcoal"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Prevent checkout when bag is empty
  if (cartItems.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-charcoal">
          <FiShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-serif text-3xl font-bold text-charcoal">
          No Items To Check Out
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Add products to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/products"
          className="btn mt-7 border-0 bg-charcoal px-7 text-white hover:bg-neutral-800"
        >
          Browse Products
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-base-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-base-300 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Express Checkout
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-charcoal">
            Delivery &amp; Order Confirmation
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Customer Form */}
          <form
            onSubmit={handlePlaceOrder}
            noValidate
            className="space-y-6 rounded-2xl border border-base-300 bg-base-100 p-6 lg:col-span-2"
          >
            <h2 className="font-serif text-xl font-bold text-charcoal">
              Shipping Details
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Customer Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Alex Mercer"
                  className="input input-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-error">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@example.com"
                  className="input input-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-error">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 234-5678"
                  className="input input-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-error">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="address"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Delivery Address *
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="742 Evergreen Terrace, Apt 4B"
                  className="input input-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-error">{errors.address}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  City *
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="New York"
                  className="input input-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-error">{errors.city}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="postalCode"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Postal Code *
                </label>
                <input
                  id="postalCode"
                  name="postalCode"
                  type="text"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="10012"
                  className="input input-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                />
                {errors.postalCode && (
                  <p className="mt-1 text-xs text-error">{errors.postalCode}</p>
                )}
              </div>
            </div>

            {/* Payment Method */}
            <div className="border-t border-base-300 pt-6">
              <h2 className="font-serif text-xl font-bold text-charcoal">
                Payment Method
              </h2>
              <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl border border-charcoal bg-cream/60 p-4">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={formData.paymentMethod === 'Cash on Delivery'}
                    onChange={handleChange}
                    className="radio radio-sm checked:bg-charcoal"
                  />
                  <div>
                    <p className="text-sm font-semibold text-charcoal">
                      Cash on Delivery (COD)
                    </p>
                    <p className="text-xs text-neutral-600">
                      Pay in cash upon receiving your parcel at your doorstep.
                    </p>
                  </div>
                </div>
                <FiLock className="h-4 w-4 text-olive" />
              </label>
            </div>

            <button
              type="submit"
              className="btn w-full border-0 bg-charcoal text-white hover:bg-neutral-800 sm:w-auto sm:px-10"
            >
              Place Order
              <FiArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Order Summary Sidebar */}
          <aside className="rounded-2xl border border-base-300 bg-cream p-6 lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-serif text-xl font-bold text-charcoal">
              Order Summary
            </h2>

            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto border-b border-base-300 pb-4">
              {cartItems.map((item) => (
                <div key={item.cartItemId} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-12 rounded-md border border-base-300 bg-white object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-charcoal">
                      {item.name}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {item.selectedSize} &bull; {item.selectedColor} &times;{' '}
                      {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-charcoal">
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span className="font-medium text-charcoal">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Shipping</span>
                <span className="font-medium text-charcoal">
                  {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-base-300 pt-3 text-base font-bold text-charcoal">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
