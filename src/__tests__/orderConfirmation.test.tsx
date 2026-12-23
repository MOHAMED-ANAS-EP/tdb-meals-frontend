import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { setMockFailureRate, setMockLatencyRange } from '../api/config';
import { getOrders, resetMockDb } from '../api/mealsApi';
import { CART_STORAGE_KEY } from '../store/cartSlice';
import { OrderPage } from '../pages/OrderPage';
import { renderWithProviders } from './testUtils';

async function prepareValidOrder(user: ReturnType<typeof userEvent.setup>) {
  await screen.findByRole('heading', { name: 'Veg Lunch Thali' });

  await user.click(screen.getByRole('button', { name: /add veg lunch thali to cart/i }));
  await user.click(screen.getByRole('button', { name: /increase veg lunch thali quantity/i }));
  await user.click(screen.getByRole('button', { name: /add breakfast to cart/i }));

  await user.type(screen.getByLabelText(/pilgrim name/i), 'Lakshmi Menon');
  await user.type(screen.getByLabelText(/phone number/i), '9847012345');

  const hallSelect = screen.getByLabelText(/dining hall/i);
  await waitFor(() => {
    expect(hallSelect).not.toBeDisabled();
  });
  await user.selectOptions(hallSelect, 'hall-sab-1');
}

describe('P3 – Order Confirmation', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetMockDb();
    setMockLatencyRange(0, 0);
    setMockFailureRate(0);
  });

  it('creates only one order on double-click, displays confirmation, and clears cart', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    await prepareValidOrder(user);
    setMockLatencyRange(40, 40);

    const submitButton = screen.getByRole('button', { name: /place order/i });
    await user.dblClick(submitButton);

    expect(await screen.findByRole('heading', { name: /meal coupon confirmed/i })).toBeInTheDocument();
    expect(screen.getByTestId('confirmed-order-number')).toHaveTextContent(/^TDB-2026-\d{4}$/);
    expect(screen.getByTestId('confirmed-dining-hall')).toHaveTextContent(
      'Malikappuram Annadanam Mandapam',
    );
    expect(screen.getByTestId('confirmed-order-total')).toHaveTextContent('₹160');

    setMockLatencyRange(0, 0);
    const orders = await getOrders({ page: 1, pageSize: 10 });
    expect(orders.total).toBe(53);
    expect(window.localStorage.getItem(CART_STORAGE_KEY)).toBeNull();

    await user.click(screen.getByRole('button', { name: /place another order/i }));
    expect(await screen.findByText(/no meals added yet/i)).toBeInTheDocument();
  });

  it('preserves cart and form values on API failure and succeeds on retry', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    await prepareValidOrder(user);

    // Force submission failure
    setMockFailureRate(1);
    await user.click(screen.getByRole('button', { name: /place order/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/order could not be placed/i);

    // Cart and form values must remain unchanged
    expect(screen.getByTestId('cart-total')).toHaveTextContent('₹160');
    expect(screen.getByLabelText(/pilgrim name/i)).toHaveValue('Lakshmi Menon');
    expect(screen.getByLabelText(/phone number/i)).toHaveValue('9847012345');
    expect(screen.getByLabelText(/dining hall/i)).toHaveValue('hall-sab-1');

    // Retry once network recovers
    setMockFailureRate(0);
    await user.click(screen.getByRole('button', { name: /place order/i }));

    expect(await screen.findByRole('heading', { name: /meal coupon confirmed/i })).toBeInTheDocument();
    expect(screen.getByTestId('confirmed-order-total')).toHaveTextContent('₹160');
  });

  it('generates a fresh idempotency key when order details are edited after failure', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    await prepareValidOrder(user);

    setMockFailureRate(1);
    await user.click(screen.getByRole('button', { name: /place order/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/order could not be placed/i);

    const nameInput = screen.getByLabelText(/pilgrim name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Divya Chandran');

    setMockFailureRate(0);
    await user.click(screen.getByRole('button', { name: /place order/i }));

    expect(await screen.findByRole('heading', { name: /meal coupon confirmed/i })).toBeInTheDocument();
    expect(screen.getByText(/divya chandran/i)).toBeInTheDocument();
  });
});
