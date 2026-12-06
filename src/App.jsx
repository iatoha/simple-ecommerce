import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter basename="/simple-ecommerce">
        <AppRoutes />
      </BrowserRouter>
    </CartProvider>
  );
}
