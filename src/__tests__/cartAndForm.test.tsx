import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { setMockFailureRate, setMockLatencyRange } from '../api/config';
import { resetMockDb } from '../api/mealsApi';
import { OrderPage } from '../pages/OrderPage';
import { CART_STORAGE_KEY } from '../store/cartSlice';
import { addDaysLocalISO } from '../utils/date';
import { renderWithProviders } from './testUtils';

describe('P2 – Cart and Order Form', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetMockDb();
    setMockLatencyRange(0, 0);
    setMockFailureRate(0);
  });

  it('calculates ₹160 for 2 Veg Lunch Thali (₹60) and 1 Breakfast (₹40)', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });

    await user.click(screen.getByRole('button', { name: /add veg lunch thali to cart/i }));
    await user.click(screen.getByRole('button', { name: /increase veg lunch thali quantity/i }));
    await user.click(screen.getByRole('button', { name: /add breakfast to cart/i }));

    expect(screen.getByTestId('cart-total')).toHaveTextContent('₹160');

    // Removing Breakfast lowers total to ₹120
    await user.click(screen.getByRole('button', { name: /remove breakfast/i }));
    expect(screen.getByTestId('cart-total')).toHaveTextContent('₹120');
  });

  it('persists cart items in localStorage across a page refresh', async () => {
    const user = userEvent.setup();
    const firstRender = renderWithProviders(<OrderPage />);

    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
    await user.click(screen.getByRole('button', { name: /add veg lunch thali to cart/i }));
    await user.click(screen.getByRole('button', { name: /increase veg lunch thali quantity/i }));
    expect(screen.getByTestId('cart-total')).toHaveTextContent('₹120');

    // Simulate full browser refresh by unmounting and mounting with a fresh Redux store
    firstRender.unmount();
    renderWithProviders(<OrderPage />);

    expect(await screen.findByTestId('cart-total')).toHaveTextContent('₹120');
    expect(screen.getByLabelText(/^quantity of veg lunch thali$/i)).toHaveTextContent('2');
  });

  it('shows inline validation messages next to each invalid field including past date', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
    await user.click(screen.getByRole('button', { name: /add veg lunch thali to cart/i }));

    const dateInput = screen.getByLabelText(/meal date/i);
    await user.clear(dateInput);
    await user.type(dateInput, addDaysLocalISO(-2));

    await user.click(screen.getByRole('button', { name: /place order/i }));

    expect(await screen.findByText(/pilgrim name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/phone number is required/i)).toBeInTheDocument();
    expect(screen.getByText(/please select a dining hall/i)).toBeInTheDocument();
    expect(screen.getByText(/meal date cannot be in the past/i)).toBeInTheDocument();

    // Fix phone to invalid value and verify specific Indian mobile error
    await user.type(screen.getByLabelText(/phone number/i), '12345');
    await waitFor(() => {
      expect(screen.getByText(/valid 10-digit indian mobile number/i)).toBeInTheDocument();
    });
  });

  it('asks confirmation before clearing cart when switching centres', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
    await user.click(screen.getByRole('button', { name: /add veg lunch thali to cart/i }));

    const centreSelect = screen.getByLabelText(/pilgrim centre/i);
    await user.selectOptions(centreSelect, 'ctr-pamba');

    expect(await screen.findByRole('alertdialog')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /clear cart & switch/i }));

    expect(await screen.findByRole('heading', { name: 'Pamba Kanji Meal' })).toBeInTheDocument();
    expect(screen.getByText(/no meals added yet/i)).toBeInTheDocument();
  });

  it('ignores corrupted items stored in localStorage instead of producing NaN totals', async () => {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({
        centreId: 'ctr-sabarimala',
        items: [
          { mealId: 'bad-1', name: 'Broken', unitPrice: '60', quantity: 2 },
          { mealId: 'bad-2', name: 'Zero qty', unitPrice: 40, quantity: 0 },
          { mealId: 'meal-sab-2', name: 'Veg Lunch Thali', unitPrice: 60, quantity: 2 },
        ],
      }),
    );

    renderWithProviders(<OrderPage />);
    expect(await screen.findByTestId('cart-total')).toHaveTextContent('₹120');
  });

  it('blocks letters and symbols from being entered into the phone number field', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
    const phoneInput = screen.getByLabelText(/phone number/i);
    await user.type(phoneInput, '98ab@#470!12345678');

    expect(phoneInput).toHaveValue('9847012345');
  });
});
