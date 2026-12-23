export type OrderStatus = 'CONFIRMED' | 'CANCELLED';

export type MealCategory = 'Breakfast' | 'Lunch' | 'Evening' | 'Dinner' | 'Prasadam';

export interface Centre {
  id: string;
  name: string;
  district: string;
  description: string;
}

export interface Meal {
  id: string;
  centreId: string;
  name: string;
  category: MealCategory;
  description: string;
  servingWindow: string;
  price: number;
  active: boolean;
}

export interface DiningHall {
  id: string;
  centreId: string;
  name: string;
  location: string;
  capacity: number;
}

export interface OrderItem {
  mealId: string;
  mealName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  centreId: string;
  centreName: string;
  diningHallId: string;
  diningHallName: string;
  pilgrimName: string;
  phone: string;
  mealDate: string; // YYYY-MM-DD (local IST)
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string; // ISO timestamp
}

export interface CreateOrderItemInput {
  mealId: string;
  quantity: number;
}

export interface CreateOrderRequest {
  centreId: string;
  diningHallId: string;
  pilgrimName: string;
  phone: string;
  mealDate: string; // YYYY-MM-DD
  items: CreateOrderItemInput[];
  idempotencyKey?: string;
}

export interface OrdersQuery {
  date?: string;
  status?: OrderStatus | 'ALL';
  phone?: string;
  page?: number;
  pageSize?: number;
}

export interface PaginatedOrders {
  items: Order[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface CartItem {
  mealId: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly retryable: boolean;

  constructor(message: string, status = 500, retryable = true) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.retryable = retryable;
  }
}

export function getErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (error instanceof ApiError) {
    return error.message;
  }
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}
