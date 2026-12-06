import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiCheck,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiStar,
} from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { useCart } from '../hooks/useCart';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';

function ProductDetailsContent({ product }) {
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'One Size');
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] || 'Standard'
  );
  const [quantity, setQuantity] = useState(1);

  // Related products in the same category excluding the current item.
  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (item) => item.category === product.category && item.id !== product.id
      ).slice(0, 4),
    [product]
  );

  const finalPrice = getDiscountedPrice(product.price, product.discount);
  const hasDiscount = product.discount > 0;
  const isOutOfStock = product.stock <= 0;

  function handleAddToCart() {
    if (isOutOfStock) return;
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
  }

  return (
    <div className="bg-base-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-neutral-500">
          <Link to="/" className="hover:text-charcoal">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-charcoal"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="truncate font-medium text-charcoal">{product.name}</span>
        </nav>

        {/* Product Detail Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Image Column */}
          <div className="relative overflow-hidden rounded-2xl border border-base-300 bg-cream">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[4/5] w-full object-cover object-center"
            />
            {hasDiscount && (
              <span className="badge absolute left-4 top-4 border-0 bg-charcoal px-3 py-3 text-xs font-semibold text-white">
                Save {product.discount}%
              </span>
            )}
          </div>

          {/* Info & Controls Column */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                {product.brand}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-base-200 px-3 py-1 text-xs font-semibold text-charcoal">
                <FiStar className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)} Rating
              </span>
            </div>

            <h1 className="mt-2 font-serif text-3xl font-bold text-charcoal sm:text-4xl">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-charcoal">
                {formatCurrency(finalPrice)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base text-neutral-400 line-through">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="text-xs font-semibold text-olive">
                    ({product.discount}% OFF)
                  </span>
                </>
              )}
            </div>

            {/* Stock status */}
            <div className="mt-4">
              {isOutOfStock ? (
                <span className="badge border-0 bg-error/15 px-3 py-2.5 text-xs font-semibold text-error">
                  Out of Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
                  <FiCheck className="h-4 w-4" />
                  In Stock &mdash; {product.stock} units ready to ship
                </span>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {product.description}
            </p>

            <div className="my-6 border-t border-base-300" />

            {/* Size selector */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                  Select Size
                </span>
                <span className="text-xs text-neutral-500">Selected: {selectedSize}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3rem] rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-charcoal bg-charcoal text-white'
                        : 'border-base-300 bg-base-100 text-charcoal hover:border-charcoal'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                  Select Color
                </span>
                <span className="text-xs text-neutral-500">Selected: {selectedColor}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                      selectedColor === color
                        ? 'border-charcoal bg-cream font-semibold text-charcoal ring-1 ring-charcoal'
                        : 'border-base-300 bg-base-100 text-neutral-700 hover:border-charcoal'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center justify-between rounded-lg border border-base-300 bg-base-100 px-2 py-1 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  className="btn btn-ghost btn-sm btn-square text-charcoal disabled:opacity-35"
                  aria-label="Decrease quantity"
                >
                  <FiMinus className="h-4 w-4" />
                </button>
                <span className="text-sm font-semibold text-charcoal">{quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) => Math.min(product.stock, prev + 1))
                  }
                  disabled={quantity >= product.stock}
                  className="btn btn-ghost btn-sm btn-square text-charcoal disabled:opacity-35"
                  aria-label="Increase quantity"
                >
                  <FiPlus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleAddToCart}
                className="btn flex-1 border-0 bg-charcoal text-white hover:bg-neutral-800 disabled:bg-neutral-300"
              >
                <FiShoppingBag className="h-4 w-4" />
                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>

            {/* Details summary box */}
            <div className="mt-8 rounded-xl border border-base-300 bg-cream/60 p-4 text-xs text-neutral-600">
              <ul className="space-y-1.5">
                <li>&bull; Category: {product.category}</li>
                <li>&bull; Cash on Delivery &amp; 30-day size exchanges included</li>
                <li>&bull; Complimentary shipping on orders above ৳150</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 border-t border-base-300 pt-12">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                  Complete The Look
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-charcoal">
                  Related {product.category}
                </h2>
              </div>
              <Link
                to={`/products?category=${encodeURIComponent(product.category)}`}
                className="text-sm font-semibold text-charcoal hover:text-olive"
              >
                View All
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default function ProductDetailsPage() {
  const { id } = useParams();

  // Retrieve the selected product using Array.prototype.find().
  const product = useMemo(
    () => PRODUCTS.find((item) => item.id === Number(id)),
    [id]
  );

  if (!product) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
        <span className="badge border-0 bg-base-200 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-olive">
          Item Unavailable
        </span>
        <h1 className="mt-4 font-serif text-3xl font-bold text-charcoal">
          Product Not Found
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          The item you are looking for may have moved or does not exist in our catalog.
        </p>
        <Link
          to="/products"
          className="btn mt-7 border-0 bg-charcoal text-white hover:bg-neutral-800"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to All Products
        </Link>
      </div>
    );
  }

  // Keying by product.id resets variant and quantity state automatically across product routes.
  return <ProductDetailsContent key={product.id} product={product} />;
}
