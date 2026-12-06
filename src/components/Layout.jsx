import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import CartToast from './CartToast';
import Footer from './Footer';
import Navbar from './Navbar';

export default function Layout() {
  const { pathname, search } = useLocation();

  // Scroll smoothly to top when navigating between routes or category queries.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search]);

  return (
    <div className="flex min-h-screen flex-col bg-base-100 text-charcoal">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartToast />
    </div>
  );
}
