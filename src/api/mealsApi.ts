import {
  ApiError,
  type Centre,
  type CreateOrderRequest,
  type DiningHall,
  type Meal,
  type Order,
  type OrdersQuery,
  type PaginatedOrders,
} from '../types/domain';
import {
  getMaxBookingDateISO,
  getTodayLocalISO,
  isBeyondMaxBookingWindow,
  isPastDate,
  isValidISODate,
} from '../utils/date';
import { isValidPilgrimName, sanitizeName } from '../utils/orderSchema';
import { isValidIndianMobile, normalizePhone } from '../utils/phone';
import { getMockApiConfig } from './config';
import { SEED_CENTRES, SEED_DINING_HALLS, SEED_MEALS, buildSeedOrders } from './mockData';

let ordersDb: Order[] = buildSeedOrders();
let orderSequence = ordersDb.length;
const idempotencyMap = new Map<string, Order>();

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

async function simulateNetwork(actionLabel: string): Promise<void> {
  const { minLatencyMs, maxLatencyMs, failureRate } = getMockApiConfig();
  const delayMs =
    minLatencyMs + Math.floor(Math.random() * Math.max(1, maxLatencyMs - minLatencyMs + 1));

  if (delayMs > 0) {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, delayMs);
    });
  }

  if (Math.random() < failureRate) {
    throw new ApiError(
      `Temporary network error while ${actionLabel}. Please try again.`,
      503,
      true,
    );
  }
}

export function resetMockDb(): void {
  ordersDb = buildSeedOrders();
  orderSequence = ordersDb.length;
  idempotencyMap.clear();
}

export async function getCentres(): Promise<Centre[]> {
  await simulateNetwork('loading pilgrim centres');
  return clone(SEED_CENTRES);
}

export async function getMeals(centreId: string): Promise<Meal[]> {
  await simulateNetwork('loading meals');
  const centre = SEED_CENTRES.find((c) => c.id === centreId);
  if (!centre) {
    throw new ApiError('Selected pilgrim centre was not found.', 404, false);
  }
  return clone(SEED_MEALS.filter((m) => m.centreId === centreId));
}

export async function getDiningHalls(centreId: string): Promise<DiningHall[]> {
  await simulateNetwork('loading dining halls');
  const centre = SEED_CENTRES.find((c) => c.id === centreId);
  if (!centre) {
    throw new ApiError('Selected pilgrim centre was not found.', 404, false);
  }
  return clone(SEED_DINING_HALLS.filter((h) => h.centreId === centreId));
}

export async function createOrder(request: CreateOrderRequest): Promise<Order> {
  await simulateNetwork('placing your order');

  // Idempotency check protects retries and double submissions at the API layer
  if (request.idempotencyKey && idempotencyMap.has(request.idempotencyKey)) {
    return clone(idempotencyMap.get(request.idempotencyKey)!);
  }

  const centre = SEED_CENTRES.find((c) => c.id === request.centreId);
  if (!centre) {
    throw new ApiError('Please select a valid pilgrim centre.', 400, false);
  }

  const hall = SEED_DINING_HALLS.find(
    (h) => h.id === request.diningHallId && h.centreId === request.centreId,
  );
  if (!hall) {
    throw new ApiError('Selected dining hall does not belong to this centre.', 400, false);
  }

  const trimmedName = sanitizeName(request.pilgrimName);
  if (!isValidPilgrimName(trimmedName)) {
    throw new ApiError('Please enter a valid pilgrim name.', 400, false);
  }

  if (!isValidIndianMobile(request.phone)) {
    throw new ApiError('Please enter a valid 10-digit Indian mobile number.', 400, false);
  }
  const phone = normalizePhone(request.phone);

  if (!isValidISODate(request.mealDate) || isPastDate(request.mealDate, getTodayLocalISO())) {
    throw new ApiError('Meal date cannot be in the past.', 400, false);
  }
  if (isBeyondMaxBookingWindow(request.mealDate, getMaxBookingDateISO())) {
    throw new ApiError('Meal date is beyond the allowed advance booking window.', 400, false);
  }

  if (!request.items || request.items.length === 0) {
    throw new ApiError('Your cart is empty. Add at least one meal.', 400, false);
  }

  const seenMealIds = new Set<string>();
  const resolvedItems = request.items.map((item) => {
    if (seenMealIds.has(item.mealId)) {
      throw new ApiError('Duplicate meal entries are not allowed in a single order.', 400, false);
    }
    seenMealIds.add(item.mealId);
    const meal = SEED_MEALS.find(
      (m) => m.id === item.mealId && m.centreId === request.centreId,
    );
    if (!meal || !meal.active) {
      throw new ApiError('One or more selected meals are currently unavailable.', 400, false);
    }
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) {
      throw new ApiError(`Invalid quantity for ${meal.name}.`, 400, false);
    }
    return {
      mealId: meal.id,
      mealName: meal.name,
      unitPrice: meal.price,
      quantity: item.quantity,
      lineTotal: meal.price * item.quantity,
    };
  });

  const totalAmount = resolvedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  orderSequence += 1;
  const seq = String(orderSequence).padStart(4, '0');
  const order: Order = {
    id: `ord-${Date.now()}-${seq}`,
    orderNumber: `TDB-2026-${seq}`,
    centreId: centre.id,
    centreName: centre.name,
    diningHallId: hall.id,
    diningHallName: hall.name,
    pilgrimName: trimmedName,
    phone,
    mealDate: request.mealDate,
    items: resolvedItems,
    totalAmount,
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
  };

  ordersDb.unshift(order);
  if (request.idempotencyKey) {
    idempotencyMap.set(request.idempotencyKey, order);
  }

  return clone(order);
}

export async function getOrders(query: OrdersQuery = {}): Promise<PaginatedOrders> {
  await simulateNetwork('loading orders');

  const pageSize = Math.max(1, Math.min(50, Math.floor(query.pageSize ?? 10)));
  const requestedPage = Math.max(1, Math.floor(query.page ?? 1));
  const rawPhoneQuery = query.phone?.trim() ?? '';
  const hasInvalidPhoneChars = rawPhoneQuery.length > 0 && !/^[\d\s\-()+]+$/.test(rawPhoneQuery);
  const normalizedPhone = rawPhoneQuery ? normalizePhone(rawPhoneQuery) : '';
  const statusFilter = query.status && query.status !== 'ALL' ? query.status : undefined;
  const dateFilter = query.date && isValidISODate(query.date) ? query.date : undefined;

  const filtered = ordersDb.filter((order) => {
    if (hasInvalidPhoneChars) {
      return false;
    }
    if (dateFilter && order.mealDate !== dateFilter) {
      return false;
    }
    if (statusFilter && order.status !== statusFilter) {
      return false;
    }
    if (normalizedPhone && !normalizePhone(order.phone).includes(normalizedPhone)) {
      return false;
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(requestedPage, totalPages);
  const start = (safePage - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);

  return {
    items: clone(items),
    total,
    page: safePage,
    pageSize,
    totalPages,
  };
}

export async function cancelOrder(orderId: string): Promise<Order> {
  await simulateNetwork('cancelling the order');

  const index = ordersDb.findIndex((o) => o.id === orderId);
  if (index === -1) {
    throw new ApiError('Order not found.', 404, false);
  }
  if (ordersDb[index].status === 'CANCELLED') {
    throw new ApiError('This order is already cancelled.', 409, false);
  }

  ordersDb[index] = {
    ...ordersDb[index],
    status: 'CANCELLED',
  };

  return clone(ordersDb[index]);
}
