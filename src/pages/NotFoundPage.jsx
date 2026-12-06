import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-olive">
        Error 404
      </p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-charcoal">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-neutral-600">
        The page you requested could not be found. Return to our storefront to continue
        browsing.
      </p>
      <Link
        to="/"
        className="btn mt-7 border-0 bg-charcoal text-white hover:bg-neutral-800"
      >
        <FiArrowLeft className="h-4 w-4" />
        Return Home
      </Link>
    </div>
  );
}
