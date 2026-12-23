import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { setMockFailureRate, setMockLatencyRange } from '../api/config';
import { resetMockDb } from '../api/mealsApi';
import { App } from '../App';
import { OrderPage } from '../pages/OrderPage';
import { OrdersPage } from '../pages/OrdersPage';
import { renderWithProviders } from './testUtils';

describe('P5 – Mobile & Accessibility', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetMockDb();
    setMockLatencyRange(0, 0);
    setMockFailureRate(0);
  });

  it('exposes a skip-to-main-content link targeting the main landmark', async () => {
    renderWithProviders(<App />);
    const skipLink = screen.getByRole('link', { name: /skip to main content/i });
    expect(skipLink).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
  });

  it('completes the entire meal ordering flow using keyboard alone without clicking', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });

    // Tab to centre select -> search meals input
    await user.tab();
    expect(screen.getByLabelText(/pilgrim centre/i)).toHaveFocus();

    await user.tab();
    const searchInput = screen.getByLabelText(/search meals/i);
    expect(searchInput).toHaveFocus();

    // Filter down to Veg Lunch Thali via keyboard typing
    await user.keyboard('lun');
    expect(screen.getByRole('heading', { name: 'Veg Lunch Thali' })).toBeInTheDocument();

    // Tab to clear search button, then to the Add button on Veg Lunch Thali
    const addButton = screen.getByRole('button', { name: /add veg lunch thali to cart/i });
    while (document.activeElement !== addButton) {
      await user.tab();
    }
    expect(addButton).toHaveFocus();
    await user.keyboard('{Enter}');

    // Cart now has 1 item -> tab directly to Pilgrim Name field
    const nameInput = screen.getByLabelText(/pilgrim name/i);
    while (document.activeElement !== nameInput) {
      await user.tab();
    }
    await user.keyboard('Suresh Kumar');

    await user.tab();
    expect(screen.getByLabelText(/phone number/i)).toHaveFocus();
    await user.keyboard('9847012345');

    await user.tab();
    const hallSelect = screen.getByLabelText(/dining hall/i);
    await waitFor(() => {
      expect(hallSelect).not.toBeDisabled();
    });
    expect(hallSelect).toHaveFocus();
    await user.selectOptions(hallSelect, 'hall-sab-1');

    // Tab across meal date to Place order button and submit via Enter
    await user.tab();
    expect(screen.getByLabelText(/meal date/i)).toHaveFocus();

    await user.tab();
    const submitButton = screen.getByRole('button', { name: /place order/i });
    expect(submitButton).toHaveFocus();
    await user.keyboard('{Enter}');

    const confirmedHeading = await screen.findByRole('heading', {
      name: /meal coupon confirmed/i,
    });
    expect(confirmedHeading).toHaveFocus();
    expect(screen.getByTestId('confirmed-order-total')).toHaveTextContent('₹60');
  });

  it('links form errors via aria-invalid and aria-describedby and focuses the first invalid field', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrderPage />);

    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
    await user.click(screen.getByRole('button', { name: /add veg lunch thali to cart/i }));
    await user.click(screen.getByRole('button', { name: /place order/i }));

    const nameInput = screen.getByLabelText(/pilgrim name/i);
    await waitFor(() => {
      expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    });

    const describedById = nameInput.getAttribute('aria-describedby');
    expect(describedById).toBeTruthy();
    expect(document.getElementById(describedById!)).toHaveAttribute('role', 'alert');
    expect(nameInput).toHaveFocus();
  });

  it('finds all staff filter controls by accessible label', async () => {
    renderWithProviders(<OrdersPage />, { initialEntries: ['/orders'] });

    expect(screen.getByLabelText(/meal date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^status$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/search by phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/rows per page/i)).toBeInTheDocument();

    await screen.findByText(/page 1 of 6/i);
  });

  it('switches UI across English, Malayalam, Tamil, Kannada, and Hindi and omits mock dropdown', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);

    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
    expect(screen.queryByLabelText(/mock api fail rate/i)).not.toBeInTheDocument();

    const langSelect = screen.getByLabelText(/select language/i);

    await user.selectOptions(langSelect, 'ml');
    expect(document.documentElement.lang).toBe('ml');
    expect(screen.getByText('തിരുവിതാംകൂർ ദേവസ്വം ബോർഡ്')).toBeInTheDocument();
    expect(screen.getByLabelText('തീർത്ഥാടന കേന്ദ്രം')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('ഭാഷ തിരഞ്ഞെടുക്കുക'), 'ta');
    expect(document.documentElement.lang).toBe('ta');
    expect(screen.getByText('திருவிதாங்கூர் தேவசம் வாரியம்')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('மொழியைத் தேர்ந்தெடுக்கவும்'), 'kn');
    expect(document.documentElement.lang).toBe('kn');
    expect(screen.getByText('ತಿರುವಾಂಕೂರು ದೇವಸ್ವಂ ಮಂಡಳಿ')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ'), 'hi');
    expect(document.documentElement.lang).toBe('hi');
    expect(screen.getByText('त्रावणकोर देवस्वोम बोर्ड')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('भाषा चुनें'), 'en');
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByText('Travancore Devaswom Board')).toBeInTheDocument();
  });

  it('localizes pagination range and page indicator in Malayalam', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, { initialEntries: ['/orders'] });

    expect(await screen.findByText(/showing 1–10 of 52 orders/i)).toBeInTheDocument();
    expect(screen.getByText(/page 1 of 6/i)).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/select language/i), 'ml');
    expect(screen.getByText('ആകെ 52 ഓർഡറുകളിൽ 1–10 കാണിക്കുന്നു')).toBeInTheDocument();
    expect(screen.getByText('പേജ് 1 / 6')).toBeInTheDocument();
  });
});
