import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { setMockFailureRate, setMockLatencyRange } from '../api/config';
import { getOrders, resetMockDb } from '../api/mealsApi';
import { OrdersPage } from '../pages/OrdersPage';
import { renderWithProviders } from './testUtils';

describe('P4 – Staff Orders List', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetMockDb();
    setMockLatencyRange(0, 0);
    setMockFailureRate(0);
  });

  it('filters by status, shows only matching orders, and resets pagination to page 1', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrdersPage />, { initialEntries: ['/orders?page=2'] });

    expect(await screen.findByText(/page 2 of 6/i)).toBeInTheDocument();

    const statusSelect = screen.getByLabelText(/^status$/i);
    await user.selectOptions(statusSelect, 'CANCELLED');

    expect(await screen.findByText(/page 1 of/i)).toBeInTheDocument();
    const table = screen.getByRole('table');
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      expect(within(row).getByText('Cancelled')).toBeInTheDocument();
    }
  });

  it('restores filters and page number from URL query params (refresh persistence)', async () => {
    renderWithProviders(<OrdersPage />, {
      initialEntries: ['/orders?status=CONFIRMED&page=2'],
    });

    expect(await screen.findByText(/page 2 of/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^status$/i)).toHaveValue('CONFIRMED');
  });

  it('cancels an order after confirmation and updates status without reloading', async () => {
    const user = userEvent.setup();
    const seeded = await getOrders({ status: 'CONFIRMED', page: 1, pageSize: 1 });
    const targetOrder = seeded.items[0];

    renderWithProviders(<OrdersPage />, { initialEntries: ['/orders?status=CONFIRMED'] });

    const row = await screen.findByTestId(`order-row-${targetOrder.orderNumber}`);
    expect(within(row).getByText('Confirmed')).toBeInTheDocument();

    await user.click(within(row).getByRole('button', { name: new RegExp(`cancel order ${targetOrder.orderNumber}`, 'i') }));

    const dialog = await screen.findByRole('alertdialog');
    expect(dialog).toHaveTextContent(targetOrder.orderNumber);

    await user.click(within(dialog).getByRole('button', { name: /yes, cancel order/i }));

    expect(await within(row).findByText('Cancelled')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(new RegExp(targetOrder.orderNumber));
  });

  it('keeps order confirmed when cancel API fails and displays error alert', async () => {
    const user = userEvent.setup();
    const seeded = await getOrders({ status: 'CONFIRMED', page: 1, pageSize: 1 });
    const targetOrder = seeded.items[0];

    renderWithProviders(<OrdersPage />, { initialEntries: ['/orders?status=CONFIRMED'] });

    const row = await screen.findByTestId(`order-row-${targetOrder.orderNumber}`);
    await user.click(within(row).getByRole('button', { name: new RegExp(`cancel order ${targetOrder.orderNumber}`, 'i') }));

    const dialog = await screen.findByRole('alertdialog');
    setMockFailureRate(1);
    await user.click(within(dialog).getByRole('button', { name: /yes, cancel order/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/cancellation failed/i);
    expect(within(row).getByText('Confirmed')).toBeInTheDocument();
  });

  it('clamps out-of-range page query params back to the last valid page', async () => {
    renderWithProviders(<OrdersPage />, { initialEntries: ['/orders?page=99'] });

    expect(await screen.findByText(/page 6 of 6/i)).toBeInTheDocument();
  });
});
