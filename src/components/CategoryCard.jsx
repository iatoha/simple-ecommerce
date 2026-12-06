import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

export default function CategoryCard({ category, itemCount, previewImage }) {
  return (
    <Link
      to={`/products?category=${encodeURIComponent(category)}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-base-300 bg-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-charcoal/40 hover:shadow-sm"
    >
      <div className="aspect-square overflow-hidden bg-cream">
        <img
          src={previewImage}
          alt={category}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex items-center justify-between border-t border-base-300 bg-base-100 px-4 py-3">
        <div>
          <h3 className="text-sm font-semibold text-charcoal">{category}</h3>
          <p className="text-xs text-neutral-500">{itemCount} Items</p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-base-200 text-charcoal transition-colors group-hover:bg-charcoal group-hover:text-white">
          <FiArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
