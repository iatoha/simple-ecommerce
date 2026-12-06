import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { FiFilter, FiRotateCcw, FiSearch, FiX } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { formatCurrency, getDiscountedPrice } from '../utils/formatters';

const MAX_CATALOG_PRICE = Math.max(...PRODUCTS.map((p) => p.price));

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const searchInputRef = useRef(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxPrice, setMaxPrice] = useState(MAX_CATALOG_PRICE);

  // Derive URL-backed filters directly from searchParams so route links and browser history stay in sync.
  const paramCategory = searchParams.get('category');
  const selectedCategory =
    paramCategory && CATEGORIES.includes(paramCategory) ? paramCategory : 'All';
  const onlyDiscounted = searchParams.get('discounted') === 'true';
  const sortBy = searchParams.get('sort') || 'featured';

  // Focus the search input automatically when navigated via the Navbar search shortcut.
  useEffect(() => {
    if (location.state?.focusSearch) {
      searchInputRef.current?.focus();
    }
  }, [location.state]);

  // Derive unique sorted brand options from product catalog.
  const brandOptions = useMemo(() => {
    const brands = Array.from(new Set(PRODUCTS.map((product) => product.brand)));
    return ['All', ...brands.sort()];
  }, []);

  // Combined search, category, brand, price, discount filtering and price sorting.
  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const effectivePrice = getDiscountedPrice(product.price, product.discount);

      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;

      const matchesBrand =
        selectedBrand === 'All' || product.brand === selectedBrand;

      const matchesPrice = effectivePrice <= maxPrice;

      const matchesDiscount = !onlyDiscounted || product.discount > 0;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesDiscount
      );
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort(
        (a, b) =>
          getDiscountedPrice(a.price, a.discount) -
          getDiscountedPrice(b.price, b.discount)
      );
    } else if (sortBy === 'price-desc') {
      sorted.sort(
        (a, b) =>
          getDiscountedPrice(b.price, b.discount) -
          getDiscountedPrice(a.price, a.discount)
      );
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else {
      // Featured items first, then natural catalog ID order.
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
    }

    return sorted;
  }, [searchTerm, selectedCategory, selectedBrand, maxPrice, onlyDiscounted, sortBy]);

  function updateQueryParam(key, value, defaultValue) {
    const nextParams = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, String(value));
    }
    setSearchParams(nextParams, { replace: true });
  }

  function handleResetFilters() {
    setSearchTerm('');
    setSelectedBrand('All');
    setMaxPrice(MAX_CATALOG_PRICE);
    setSearchParams({}, { replace: true });
    searchInputRef.current?.focus();
  }

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedBrand !== 'All' ||
    maxPrice < MAX_CATALOG_PRICE ||
    onlyDiscounted ||
    sortBy !== 'featured';

  return (
    <div className="bg-base-100">
      {/* Header banner */}
      <section className="border-b border-base-300 bg-cream py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            MENZHUB Collection
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-charcoal sm:text-4xl">
            All Men&apos;s Fashion
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600">
            Explore curated essentials across shirts, tees, tailored trousers, footwear,
            timepieces, and leather accessories.
          </p>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Top Search & Sort Bar */}
        <div className="flex flex-col gap-4 rounded-xl border border-base-300 bg-base-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search shirts, chinos, boots, watches, brands..."
              aria-label="Search products"
              className="input input-bordered w-full border-base-300 bg-cream/40 pl-10 pr-10 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="btn btn-ghost btn-xs btn-circle absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500"
              >
                <FiX className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs font-medium text-neutral-600">
              <span>Sort by:</span>
              <select
                value={sortBy}
                onChange={(event) =>
                  updateQueryParam('sort', event.target.value, 'featured')
                }
                aria-label="Sort products"
                className="select select-bordered select-sm border-base-300 bg-base-100 text-charcoal focus:border-charcoal focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </label>
          </div>
        </div>

        {/* Sidebar Filters + Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Filter Panel */}
          <aside className="space-y-6 rounded-xl border border-base-300 bg-cream/50 p-5 lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center justify-between border-b border-base-300 pb-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                <FiFilter className="h-4 w-4 text-olive" />
                <span>Filters</span>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-xs font-medium text-olive hover:text-charcoal"
                >
                  <FiRotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                Category
              </h2>
              <div className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1.5">
                {['All', ...CATEGORIES].map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => updateQueryParam('category', category, 'All')}
                      className={`rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                        active
                          ? 'bg-charcoal font-medium text-white'
                          : 'bg-base-100 text-neutral-700 hover:bg-base-200 lg:bg-transparent'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Brand Filter */}
            <div>
              <label
                htmlFor="brand-filter"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
              >
                Brand
              </label>
              <select
                id="brand-filter"
                value={selectedBrand}
                onChange={(event) => setSelectedBrand(event.target.value)}
                className="select select-bordered select-sm mt-2.5 w-full border-base-300 bg-base-100 text-charcoal focus:border-charcoal focus:outline-none"
              >
                {brandOptions.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand === 'All' ? 'All Brands' : brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="price-range"
                  className="text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Max Price
                </label>
                <span className="text-sm font-semibold text-charcoal">
                  {formatCurrency(maxPrice)}
                </span>
              </div>
              <input
                id="price-range"
                type="range"
                min={30}
                max={MAX_CATALOG_PRICE}
                step={5}
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                className="range range-xs mt-3 [--range-shdw:#171717]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-neutral-500">
                <span>৳30</span>
                <span>{formatCurrency(MAX_CATALOG_PRICE)}</span>
              </div>
            </div>

            {/* Discounted toggle */}
            <div className="pt-1">
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                  On Sale Only
                </span>
                <input
                  type="checkbox"
                  checked={onlyDiscounted}
                  onChange={(event) =>
                    updateQueryParam('discounted', event.target.checked, false)
                  }
                  className="toggle toggle-sm checked:bg-charcoal"
                />
              </label>
            </div>
          </aside>

          {/* Product Results */}
          <div className="lg:col-span-3">
            <div className="mb-5 flex items-center justify-between text-sm text-neutral-600">
              <p>
                Showing{' '}
                <span className="font-semibold text-charcoal">
                  {filteredProducts.length}
                </span>{' '}
                of {PRODUCTS.length} products
              </p>
              {selectedCategory !== 'All' && (
                <span className="badge border-0 bg-base-200 px-3 py-2.5 text-xs font-medium text-charcoal">
                  Category: {selectedCategory}
                </span>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-base-300 bg-cream/40 px-6 py-16 text-center">
                <p className="font-serif text-xl font-semibold text-charcoal">
                  No matching products found
                </p>
                <p className="mt-2 max-w-md text-sm text-neutral-600">
                  Try widening your price range, switching categories, or clearing your
                  search keywords.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="btn mt-6 border-0 bg-charcoal text-white hover:bg-neutral-800"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
