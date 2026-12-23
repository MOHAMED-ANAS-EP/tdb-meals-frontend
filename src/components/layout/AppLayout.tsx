import { useEffect, useState, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Settings2, UtensilsCrossed, ClipboardList } from 'lucide-react';
import {
  getMockApiConfig,
  setMockFailureRate,
  subscribeMockApiConfig,
} from '../../api/config';

interface AppLayoutProps {
  children: ReactNode;
}

const FAILURE_OPTIONS = [
  { label: '0%', value: 0 },
  { label: '10% (Default)', value: 0.1 },
  { label: '50%', value: 0.5 },
  { label: '100%', value: 1 },
];

export function AppLayout({ children }: AppLayoutProps) {
  const [failureRate, setFailureRate] = useState(() => getMockApiConfig().failureRate);

  useEffect(() => {
    return subscribeMockApiConfig((cfg) => setFailureRate(cfg.failureRate));
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition whitespace-nowrap',
      isActive
        ? 'bg-[#7A1F1F] text-white shadow-xs'
        : 'text-[#57534E] hover:bg-[#F3ECE1] hover:text-[#1C1917]',
    ].join(' ');

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1C1917]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#7A1F1F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-30 border-b border-[#E7E0D4] bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7A1F1F] text-amber-100 shadow-xs"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 3c1.5 2 2.5 3.5 2.5 5a2.5 2.5 0 0 1-5 0c0-1.5 1-3 2.5-5Z" fill="currentColor" stroke="none" />
                <path d="M4 13h16l-2 4a6 6 0 0 1-12 0l-2-4Z" />
                <path d="M8 20h8" strokeLinecap="round" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight text-[#7A1F1F] sm:text-base">
                Travancore Devaswom Board
              </p>
              <p className="truncate text-xs text-[#57534E]">
                Pure Vegetarian Meal Coupon Pre-Order
              </p>
            </div>
          </div>

          <nav aria-label="Primary navigation" className="flex w-full flex-wrap items-center gap-1.5 sm:w-auto">
            <NavLink to="/" end className={navLinkClass}>
              <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Order Meals</span>
            </NavLink>
            <NavLink to="/orders" className={navLinkClass}>
              <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Staff Orders</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 outline-none sm:px-6 lg:px-8"
      >
        {children}
      </main>

      <footer className="border-t border-[#E7E0D4] bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 text-xs text-[#57534E] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Travancore Devaswom Board · Strictly Vegetarian Dining Halls · Local Mock API Mode
          </p>
          <div className="flex items-center gap-2">
            <Settings2 className="h-3.5 w-3.5 text-[#7A1F1F]" aria-hidden="true" />
            <label htmlFor="mock-failure-rate" className="font-medium text-[#1C1917]">
              Mock API fail rate:
            </label>
            <select
              id="mock-failure-rate"
              value={String(failureRate)}
              onChange={(event) => {
                try {
                  setMockFailureRate(Number(event.target.value));
                } catch (err) {
                  console.error('Failed to update mock API failure rate', err);
                }
              }}
              className="rounded-md border border-[#E7E0D4] bg-[#FAF7F2] px-2 py-1 text-xs font-medium text-[#1C1917]"
            >
              {FAILURE_OPTIONS.map((opt) => (
                <option key={opt.value} value={String(opt.value)}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </footer>
    </div>
  );
}
