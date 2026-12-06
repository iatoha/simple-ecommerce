# MENZHUB — Men's Fashion E-Commerce Store

**Tagline:** *Your Style. Your Choice.*

MENZHUB is a modern, responsive frontend men's fashion e-commerce web application built with React.js, Vite, Tailwind CSS v4, DaisyUI v5, React Router DOM, React Icons, and browser LocalStorage synchronization.

---

## Tech Stack

- **React 19** with **Vite**
- **JavaScript (ES6+)**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **DaisyUI v5**
- **React Router DOM v7**
- **React Icons**
- **Browser LocalStorage**

---

## Installation & Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Run ESLint:**
   ```bash
   npm run lint
   ```

---

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── CartToast.jsx
│   ├── CategoryCard.jsx
│   ├── Footer.jsx
│   ├── HeroCarousel.jsx
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   └── ProductCard.jsx
├── context/
│   └── CartContext.jsx
├── data/
│   └── products.js
├── hooks/
│   └── useCart.js
├── pages/
│   ├── AboutPage.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── ContactPage.jsx
│   ├── HomePage.jsx
│   ├── NotFoundPage.jsx
│   ├── ProductDetailsPage.jsx
│   └── ProductsPage.jsx
├── routes/
│   └── AppRoutes.jsx
├── utils/
│   ├── formatters.js
│   └── storage.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

---

## Mandatory React Hooks, Array Methods & Synchronization Map

### React Hooks
- **`useState`**: Used in `ProductsPage` (search query, selected category, brand, max price, discounted toggle, sorting), `ProductDetailsPage` (selected size, color, quantity), `CheckoutPage` & `ContactPage` (form data, validation errors, confirmation state), `HomePage` (newsletter email & status), `HeroCarousel` (active slide & hover pause), `Navbar` (mobile menu toggle), and `CartContext` (`cartItems` and `toastMessage`).
- **`useEffect`**:
  - `CartContext.jsx`: Persists `cartItems` to `localStorage` on every change and listens for cross-tab `storage` events; auto-dismisses toast notifications.
  - `ProductsPage.jsx`: Syncs URL query parameters (`?category=...`) and triggers search input focus from navigation state.
  - `ProductDetailsPage.jsx`: Resets selected size, color, and quantity when switching between product IDs.
  - `HeroCarousel.jsx`: Manages auto-slide timer intervals cleanly.
  - `Layout.jsx`: Scrolls to top when navigating between routes.
- **`useContext`**: Defined in `src/context/CartContext.jsx` and consumed via `src/hooks/useCart.js` across `Navbar`, `ProductCard`, `ProductDetailsPage`, `CartPage`, `CheckoutPage`, and `CartToast`.
- **`useMemo`**:
  - `ProductsPage.jsx`: Memoizes unique brand options and combined search + category + brand + price + discount filtering and sorting.
  - `CartContext.jsx`: Memoizes cart totals (`totalItems`, `subtotal`, `totalSavings`, `shippingFee`, `total`).
  - `HomePage.jsx` & `ProductDetailsPage.jsx`: Memoizes category summaries, featured/trending slices, product lookup, and related products.
- **`useRef`**: Used in `ProductsPage.jsx` (`searchInputRef`) to focus the product search input programmatically when navigating from the Navbar search button, clearing search, or resetting filters.

### Array Methods
- **`map()`**: Renders product grids, category cards, hero slides, navigation links, brand/category filters, size/color selectors, cart items, and checkout order summaries.
- **`filter()`**: Powers combined search, category, brand, price range, and discount filtering in `ProductsPage.jsx`; selects featured/trending products in `HomePage.jsx`; finds related items in `ProductDetailsPage.jsx`; and removes items in `CartContext.jsx`.
- **`find()`**: Retrieves the active product by URL `:id` in `ProductDetailsPage.jsx`, and detects existing cart items (matching product ID, size, and color) in `CartContext.jsx` so quantities update instead of creating duplicates.

### LocalStorage Synchronization
- On initial load, `CartContext` hydrates `cartItems` from `window.localStorage` (`menzhub_cart_v1`) via a lazy `useState` initializer so existing data is never overwritten on mount.
- Every add, quantity update, removal, or cart clear automatically triggers `useEffect` to persist the latest state to `localStorage`.
- Cross-tab `storage` events keep multiple tabs synchronized, and `CartContext` recalculates quantities and totals automatically across every route.
