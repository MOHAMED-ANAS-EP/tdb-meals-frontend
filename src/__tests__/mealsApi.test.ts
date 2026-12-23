import { beforeEach, describe, expect, it } from 'vitest';
import { setMockFailureRate, setMockLatencyRange } from '../api/config';
import {
  cancelOrder,
  createOrder,
  getCentres,
  getDiningHalls,
  getMeals,
  getOrders,
  resetMockDb,
} from '../api/mealsApi';
import { ApiError } from '../types/domain';
import { getTodayLocalISO } from '../utils/date';
import { formatINR } from '../utils/currency';

describe('Mock API & core utilities', () => {
  beforeEach(() => {
    resetMockDb();
    setMockLatencyRange(0, 0);
    setMockFailureRate(0);
  });

  it('seeds 3 pilgrim centres with 8-10 meals and at least 2 dining halls each', async () => {
    const centres = await getCentres();
    expect(centres.length).toBeGreaterThanOrEqual(2);

    for (const centre of centres) {
      const meals = await getMeals(centre.id);
      const halls = await getDiningHalls(centre.id);
      expect(meals.length).toBeGreaterThanOrEqual(8);
      expect(meals.length).toBeLessThanOrEqual(10);
      expect(halls.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('supports server-style pagination and filtering on ~50 seeded orders', async () => {
    const page1 = await getOrders({ page: 1, pageSize: 10 });
    expect(page1.total).toBe(52);
    expect(page1.items).toHaveLength(10);
    expect(page1.totalPages).toBe(6);

    const confirmed = await getOrders({ status: 'CONFIRMED', page: 1, pageSize: 10 });
    expect(confirmed.items.every((o) => o.status === 'CONFIRMED')).toBe(true);
  });

  it('deduplicates repeated createOrder calls sharing an idempotencyKey', async () => {
    const payload = {
      centreId: 'ctr-sabarimala',
      diningHallId: 'hall-sab-1',
      pilgrimName: 'Aravind Nair',
      phone: '9847012345',
      mealDate: getTodayLocalISO(),
      items: [
        { mealId: 'meal-sab-2', quantity: 2 },
        { mealId: 'meal-sab-1', quantity: 1 },
      ],
      idempotencyKey: 'idem-test-1',
    };

    const first = await createOrder(payload);
    const second = await createOrder(payload);
    expect(first.id).toBe(second.id);
    expect(first.totalAmount).toBe(160);
    expect(formatINR(first.totalAmount)).toBe('₹160');

    const after = await getOrders({ page: 1, pageSize: 10 });
    expect(after.total).toBe(53);
  });

  it('cancels an order and rejects cancelling it a second time', async () => {
    const page1 = await getOrders({ status: 'CONFIRMED', page: 1, pageSize: 1 });
    const target = page1.items[0];
    const cancelled = await cancelOrder(target.id);
    expect(cancelled.status).toBe('CANCELLED');

    await expect(cancelOrder(target.id)).rejects.toBeInstanceOf(ApiError);
  });

  it('rejects calls with ApiError when failure rate is 100%', async () => {
    setMockFailureRate(1);
    await expect(getCentres()).rejects.toBeInstanceOf(ApiError);
  });
});
