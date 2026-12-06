import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheckCircle,
  FiRefreshCw,
  FiShield,
  FiTruck,
} from 'react-icons/fi';
import CategoryCard from '../components/CategoryCard';
import HeroCarousel from '../components/HeroCarousel';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';

export default function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState({ type: '', message: '' });

  // Derive category summary cards using filter() and map() on real product data.
  const categoryItems = useMemo(() => {
    return CATEGORIES.map((category) => {
      const matchingProducts = PRODUCTS.filter(
        (product) => product.category === category
      );
      return {
        category,
        itemCount: matchingProducts.length,
        previewImage: matchingProducts[0]?.image || '',
      };
    });
  }, []);

  const featuredProducts = useMemo(
    () => PRODUCTS.filter((product) => product.featured).slice(0, 4),
    []
  );

  const trendingProducts = useMemo(
    () => PRODUCTS.filter((product) => product.trending).slice(0, 4),
    []
  );

  function handleNewsletterSubmit(event) {
    event.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      setNewsletterStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setNewsletterStatus({
      type: 'success',
      message: `Thanks for subscribing (${trimmed}). Welcome to Menzhub Insider updates! (Frontend demo)`,
    });
    setNewsletterEmail('');
  }

  return (
    <div>
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Value propositions bar */}
      <section className="border-b border-base-300 bg-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <FiTruck className="h-5 w-5 shrink-0 text-olive" />
            <div>
              <p className="text-sm font-semibold text-charcoal">Free Shipping Over ৳150</p>
              <p className="text-xs text-neutral-600">Reliable doorstep delivery nationwide</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FiRefreshCw className="h-5 w-5 shrink-0 text-olive" />
            <div>
              <p className="text-sm font-semibold text-charcoal">30-Day Easy Returns</p>
              <p className="text-xs text-neutral-600">Seamless size swaps &amp; exchanges</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FiShield className="h-5 w-5 shrink-0 text-olive" />
            <div>
              <p className="text-sm font-semibold text-charcoal">Cash on Delivery</p>
              <p className="text-xs text-neutral-600">Pay only when your order arrives</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Curated Wardrobe
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-charcoal sm:text-3xl">
              Shop By Category
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal transition-colors hover:text-olive"
          >
            Browse Full Catalog
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categoryItems.map((item) => (
            <CategoryCard
              key={item.category}
              category={item.category}
              itemCount={item.itemCount}
              previewImage={item.previewImage}
            />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-cream/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                Editor&apos;s Edit
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-charcoal sm:text-3xl">
                Featured Products
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal transition-colors hover:text-olive"
            >
              View All Products
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-charcoal px-6 py-12 text-white sm:px-12 lg:py-16">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-block rounded-full bg-olive/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cream">
                Limited Season Offer
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                Save Up To 20% On Tailored Staples &amp; Accessories
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                Upgrade your rotation with breathable linen shirts, tapered chinos, and
                classic leather timepieces crafted for long-term wear.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products?discounted=true"
                className="btn border-0 bg-cream px-6 text-charcoal hover:bg-white"
              >
                Shop Sale Items
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="btn btn-outline border-white/40 text-white hover:border-white hover:bg-white/10"
              >
                All Arrivals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Most Wanted
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-charcoal sm:text-3xl">
              Trending Now
            </h2>
          </div>
          <Link
            to="/products?sort=rating"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal transition-colors hover:text-olive"
          >
            Explore Top Rated
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="border-t border-base-300 bg-cream py-14">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Menzhub Dispatch
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-charcoal sm:text-3xl">
            Get First Access To New Drops
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Join our style dispatch for seasonal lookbooks, wardrobe guides, and member-only
            offers.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            noValidate
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="input input-bordered w-full border-base-300 bg-white text-charcoal focus:border-charcoal focus:outline-none"
            />
            <button
              type="submit"
              className="btn border-0 bg-charcoal px-7 text-white hover:bg-neutral-800"
            >
              Subscribe
            </button>
          </form>

          {newsletterStatus.message && (
            <p
              className={`mt-3 flex items-center justify-center gap-1.5 text-xs font-medium ${
                newsletterStatus.type === 'error' ? 'text-error' : 'text-success'
              }`}
            >
              {newsletterStatus.type === 'success' && (
                <FiCheckCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{newsletterStatus.message}</span>
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
