import { Link } from 'react-router-dom';
import { FiCheckCircle, FiX } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';

export default function CartToast() {
  const { toastMessage, setToastMessage } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="toast toast-end toast-bottom z-50">
      <div className="alert flex items-center gap-3 border border-neutral-700 bg-charcoal text-sm text-white shadow-lg">
        <FiCheckCircle className="h-4 w-4 shrink-0 text-olive" />
        <span>{toastMessage}</span>
        <Link
          to="/cart"
          onClick={() => setToastMessage('')}
          className="btn btn-xs border-0 bg-cream text-charcoal hover:bg-white"
        >
          View Bag
        </Link>
        <button
          type="button"
          onClick={() => setToastMessage('')}
          className="btn btn-ghost btn-xs btn-square text-neutral-300 hover:text-white"
          aria-label="Dismiss notification"
        >
          <FiX className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
