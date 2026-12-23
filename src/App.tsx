import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <section className="rounded-2xl border border-[#E7E0D4] bg-white p-8 text-center shadow-xs">
      <h1 className="text-xl font-semibold text-[#1C1917]">{title}</h1>
      <p className="mt-2 text-sm text-[#57534E]">{description}</p>
    </section>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <AppLayout>
        <Routes>
          <Route
            path="/"
            element={
              <PlaceholderPage
                title="Vegetarian Meal Coupon Pre-Order"
                description="Meals list (P1), Cart & Order Form (P2), and Order Confirmation (P3) arrive in upcoming pull requests."
              />
            }
          />
          <Route
            path="/orders"
            element={
              <PlaceholderPage
                title="Dining Hall Staff Orders"
                description="Staff order lookup, filters, pagination, and cancellation (P4) arrive in PR #4."
              />
            }
          />
        </Routes>
      </AppLayout>
    </ErrorBoundary>
  );
}
