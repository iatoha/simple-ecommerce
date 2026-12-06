import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiSearch, FiShoppingBag, FiX } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleQuickSearch() {
    setMobileMenuOpen(false);
    navigate('/products', { state: { focusSearch: true } });
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive
        ? 'text-charcoal border-b-2 border-charcoal pb-1'
        : 'text-neutral-600 hover:text-charcoal pb-1'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/95 backdrop-blur">
      {/* Subtle top announcement bar */}
      <div className="bg-charcoal px-4 py-1.5 text-center text-xs tracking-wider text-cream">
        COMPLIMENTARY SHIPPING ON ORDERS OVER ৳150 &nbsp;|&nbsp; YOUR STYLE. YOUR CHOICE.
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Mobile menu toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="btn btn-ghost btn-sm btn-square text-charcoal"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>

        {/* Brand logo */}
        <Link
          to="/"
          className="flex flex-col items-start leading-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="font-serif text-2xl font-bold tracking-[0.18em] text-charcoal">
            MENZHUB
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-olive">
            Your Style. Your Choice.
          </span>
        </Link>

        {/* Desktop navigation links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right actions: Search shortcut & Cart icon */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={handleQuickSearch}
            className="btn btn-ghost btn-sm gap-2 text-charcoal hover:bg-base-200"
            aria-label="Search products"
          >
            <FiSearch className="h-4 w-4" />
            <span className="hidden text-xs font-medium uppercase tracking-wider lg:inline">
              Search
            </span>
          </button>

          <Link
            to="/cart"
            className="btn btn-ghost btn-sm relative gap-2 text-charcoal hover:bg-base-200"
            aria-label={`Shopping cart with ${totalItems} items`}
          >
            <FiShoppingBag className="h-5 w-5" />
            <span className="hidden text-xs font-medium uppercase tracking-wider sm:inline">
              Bag
            </span>
            <span className="badge badge-sm border-0 bg-charcoal text-xs font-semibold text-white">
              {totalItems}
            </span>
          </Link>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-base-300 bg-base-100 px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? 'bg-base-200 text-charcoal font-semibold'
                        : 'text-neutral-600 hover:bg-base-200 hover:text-charcoal'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
