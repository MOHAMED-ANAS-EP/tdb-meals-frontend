import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { setMockFailureRate, setMockLatencyRange } from '../api/config';
import { resetMockDb } from '../api/mealsApi';
import { OrderPage } from '../pages/OrderPage';
import { renderWithProviders } from './testUtils';

describe('P1 – Meals List', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetMockDb();
    setMockLatencyRange(0, 0);
    setMockFailureRate(0);
  });

  it('filters meals case-insensitively when typing "lun" and hides inactive meals', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    // Wait for initial meals to load
    expect(await screen.findByRole('heading', { name: 'Veg Lunch Thali' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Breakfast' })).toBeInTheDocument();

    // Inactive meals must not be offered
    expect(screen.queryByRole('heading', { name: 'Festival Pongal Bowl' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Late Night Upma' })).not.toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search meals/i);
    await user.type(searchInput, 'lun');

    expect(screen.getByRole('heading', { name: 'Veg Lunch Thali' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Breakfast' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Temple Veg Dinner' })).not.toBeInTheDocument();
  });

  it('shows empty state when no meals match and clears search on button click', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    expect(await screen.findByRole('heading', { name: 'Veg Lunch Thali' })).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search meals/i);
    await user.type(searchInput, 'biriyani');

    expect(await screen.findByText(/no meals match/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear search/i }));
    expect(await screen.findByRole('heading', { name: 'Veg Lunch Thali' })).toBeInTheDocument();
    expect(searchInput).toHaveValue('');
  });

  it('shows an error alert with retry when loading fails and recovers on retry', async () => {
    const user = userEvent.setup();
    setMockFailureRate(1);
    renderWithProviders(<OrderPage />);

    const alert = await screen.findByRole('alert');
    expect(alert).toBeInTheDocument();

    const retryButton = screen.getByRole('button', { name: /try again/i });
    setMockFailureRate(0);
    await user.click(retryButton);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Veg Lunch Thali' })).toBeInTheDocument();
    });
  });

  it('loads meals for the newly selected pilgrim centre', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    expect(await screen.findByRole('heading', { name: 'Sadhya Special Meal' })).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search meals/i);
    await user.type(searchInput, 'sadhya');

    const centreSelect = screen.getByLabelText(/pilgrim centre/i);
    await user.selectOptions(centreSelect, 'ctr-pamba');

    expect(searchInput).toHaveValue('');
    expect(await screen.findByRole('heading', { name: 'Pamba Kanji Meal' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Sadhya Special Meal' })).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/showing 8 active meals/i);
  });
});
