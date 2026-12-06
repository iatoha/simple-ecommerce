import { Link } from 'react-router-dom';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { CATEGORIES } from '../data/products';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand overview */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="font-serif text-2xl font-bold tracking-[0.18em] text-white">
                MENZHUB
              </h2>
            </Link>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-olive">
              Your Style. Your Choice.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              Contemporary menswear crafted with enduring materials, sharp proportions, and
              everyday versatility for work, travel, and weekend wear.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Shop By Category
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/products?category=${encodeURIComponent(category)}`}
                    className="transition-colors hover:text-white"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Explore Menzhub
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-white">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-white">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition-colors hover:text-white">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Flagship &amp; Care
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                <span>Dhaka, Banhgadesh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="h-4 w-4 shrink-0 text-olive" />
                <span>+1 (800) 555-0194</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="h-4 w-4 shrink-0 text-olive" />
                <span>care@menzhub.example</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-400 sm:flex-row">
          <p>&copy; {currentYear} MENZHUB Menswear. All rights reserved.</p>
          <p>Cash on Delivery Available &bull; 30-Day Hassle-Free Exchanges</p>
        </div>
      </div>
    </footer>
  );
}
