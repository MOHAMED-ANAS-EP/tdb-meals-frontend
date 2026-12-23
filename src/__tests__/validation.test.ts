import { beforeEach, describe, expect, it } from 'vitest';
import { setMockFailureRate, setMockLatencyRange } from '../api/config';
import { createOrder, getOrders, resetMockDb } from '../api/mealsApi';
import { ApiError } from '../types/domain';
import {
  MAX_ADVANCE_BOOKING_DAYS,
  addDaysLocalISO,
  getTodayLocalISO,
  isBeyondMaxBookingWindow,
  isValidISODate,
} from '../utils/date';
import { isValidPilgrimName, sanitizeName } from '../utils/orderSchema';
import { isValidIndianMobile } from '../utils/phone';

describe('Validation helpers & API guards', () => {
  beforeEach(() => {
    resetMockDb();
    setMockLatencyRange(0, 0);
    setMockFailureRate(0);
  });

  it('accepts valid Indian mobile formats and rejects letters, wrong prefixes, and repeated digits', () => {
    expect(isValidIndianMobile('9847012345')).toBe(true);
    expect(isValidIndianMobile('+91 98470 12345')).toBe(true);
    expect(isValidIndianMobile('098470-12345')).toBe(true);
    expect(isValidIndianMobile('(98470) 12345')).toBe(true);

    expect(isValidIndianMobile('abc9847012345')).toBe(false);
    expect(isValidIndianMobile('98470abcde')).toBe(false);
    expect(isValidIndianMobile('9999999999')).toBe(false);
    expect(isValidIndianMobile('5847012345')).toBe(false);
    expect(isValidIndianMobile('+1 9847012345')).toBe(false);
    expect(isValidIndianMobile('++919847012345')).toBe(false);
    expect(isValidIndianMobile('984701234')).toBe(false);
    expect(isValidIndianMobile('9847012345678')).toBe(false);
  });

  it('validates English and Malayalam pilgrim names and rejects digits or symbols', () => {
    expect(sanitizeName('  Aravind   Nair  ')).toBe('Aravind Nair');
    expect(isValidPilgrimName('Aravind Nair')).toBe(true);
    expect(isValidPilgrimName('K. P. Menon')).toBe(true);
    expect(isValidPilgrimName('അരവിന്ദ് നായർ')).toBe(true);

    expect(isValidPilgrimName('12345')).toBe(false);
    expect(isValidPilgrimName('@@@')).toBe(false);
    expect(isValidPilgrimName('A')).toBe(false);
    expect(isValidPilgrimName('A'.repeat(81))).toBe(false);
  });

  it('enforces calendar validity and the advance booking window', () => {
    expect(isValidISODate('2026-02-30')).toBe(false);
    expect(isBeyondMaxBookingWindow(addDaysLocalISO(MAX_ADVANCE_BOOKING_DAYS))).toBe(false);
    expect(isBeyondMaxBookingWindow(addDaysLocalISO(MAX_ADVANCE_BOOKING_DAYS + 1))).toBe(true);
  });

  it('returns zero orders when staff phone search contains non-phone letters', async () => {
    const result = await getOrders({ phone: 'abc' });
    expect(result.total).toBe(0);
    expect(result.items).toHaveLength(0);
  });

  it('rejects duplicate mealId lines and invalid phone strings in createOrder', async () => {
    await expect(
      createOrder({
        centreId: 'ctr-sabarimala',
        diningHallId: 'hall-sab-1',
        pilgrimName: 'Aravind Nair',
        phone: '9847012345',
        mealDate: getTodayLocalISO(),
        items: [
          { mealId: 'meal-sab-2', quantity: 10 },
          { mealId: 'meal-sab-2', quantity: 12 },
        ],
      }),
    ).rejects.toBeInstanceOf(ApiError);

    await expect(
      createOrder({
        centreId: 'ctr-sabarimala',
        diningHallId: 'hall-sab-1',
        pilgrimName: 'Aravind Nair',
        phone: 'abc9847012345',
        mealDate: getTodayLocalISO(),
        items: [{ mealId: 'meal-sab-2', quantity: 1 }],
      }),
    ).rejects.toBeInstanceOf(ApiError);
  });
});
