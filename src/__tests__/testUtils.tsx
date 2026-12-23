import type { ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../i18n/LanguageContext';
import { createAppStore } from '../store';
import type { CartState } from '../store/cartSlice';

interface RenderWithProvidersOptions extends Omit<RenderOptions, 'wrapper'> {
  preloadedCart?: CartState;
  initialEntries?: string[];
}

export function renderWithProviders(
  ui: ReactElement,
  { preloadedCart, initialEntries = ['/'], ...options }: RenderWithProvidersOptions = {},
) {
  const store = createAppStore(preloadedCart);

  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <Provider store={store}>
        <LanguageProvider>
          <MemoryRouter
            initialEntries={initialEntries}
            future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
          >
            {children}
          </MemoryRouter>
        </LanguageProvider>
      </Provider>
    );
  }

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
}
