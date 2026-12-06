import { Link } from 'react-router-dom';
import { FiShoppingBag, FiStar } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const finalPrice = getDiscountedPrice(product.price, product.discount);
  const hasDiscount = product.discount > 0;
  const isOutOfStock = product.stock <= 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-base-300 bg-base-100 transition-shadow duration-200 hover:shadow-md">
      {/* Product image */}
      <Link
        to={`/products/${product.id}`}
        className="relative block aspect-[4/5] overflow-hidden bg-cream"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        {/* Discount & stock badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="badge border-0 bg-charcoal px-2.5 py-2 text-xs font-semibold text-white">
              -{product.discount}%
            </span>
          )}
          {product.stock > 0 && product.stock <= 10 && (
            <span className="badge border-0 bg-olive px-2.5 py-2 text-[11px] font-medium text-white">
              Low Stock
            </span>
          )}
        </div>
      </Link>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
          <span className="font-medium uppercase tracking-wider text-olive">
            {product.brand}
          </span>
          <span className="flex items-center gap-1 font-medium text-charcoal">
            <FiStar className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/products/${product.id}`}
          className="mt-1.5 line-clamp-1 text-base font-semibold text-charcoal transition-colors hover:text-olive"
        >
          {product.name}
        </Link>

        <p className="mt-0.5 text-xs text-neutral-500">{product.category}</p>

        {/* Price row */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-base font-bold text-charcoal">
            {formatCurrency(finalPrice)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-neutral-400 line-through">
              {formatCurrency(product.price)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => addToCart(product)}
            className="btn btn-sm border-0 bg-charcoal text-xs text-white hover:bg-neutral-800 disabled:bg-neutral-300"
          >
            <FiShoppingBag className="h-3.5 w-3.5" />
            {isOutOfStock ? 'Sold Out' : 'Add to Cart'}
          </button>
          <Link
            to={`/products/${product.id}`}
            className="btn btn-outline btn-sm border-base-300 text-xs text-charcoal hover:border-charcoal hover:bg-base-200 hover:text-charcoal"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
