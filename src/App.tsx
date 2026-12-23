import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { OrderPage } from './pages/OrderPage';
import { OrdersPage } from './pages/OrdersPage';

export function App() {
  return (
    <ErrorBoundary>
      <AppLayout>
        <Routes>
          <Route path="/" element={<OrderPage />} />
          <Route path="/orders" element={<OrdersPage />} />
        </Routes>
      </AppLayout>
    </ErrorBoundary>
  );
}
