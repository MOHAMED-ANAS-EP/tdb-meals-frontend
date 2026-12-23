import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../types/domain';

export const CART_STORAGE_KEY = 'tdb_meals_cart_v1';
export const MAX_ITEM_QUANTITY = 20;

export interface CartState {
  centreId: string | null;
  items: CartItem[];
}

export const EMPTY_CART: CartState = {
  centreId: null,
  items: [],
};

function sanitizeCartItem(entry: unknown): CartItem | null {
  if (!entry || typeof entry !== 'object') {
    return null;
  }
  const candidate = entry as Partial<CartItem>;
  if (
    typeof candidate.mealId !== 'string' ||
    candidate.mealId.trim().length === 0 ||
    typeof candidate.name !== 'string' ||
    candidate.name.trim().length === 0 ||
    typeof candidate.unitPrice !== 'number' ||
    !Number.isFinite(candidate.unitPrice) ||
    candidate.unitPrice < 0 ||
    typeof candidate.quantity !== 'number' ||
    !Number.isInteger(candidate.quantity) ||
    candidate.quantity < 1
  ) {
    return null;
  }
  return {
    mealId: candidate.mealId,
    name: candidate.name,
    unitPrice: candidate.unitPrice,
    quantity: Math.min(MAX_ITEM_QUANTITY, candidate.quantity),
  };
}

export function loadCartFromStorage(): CartState {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return EMPTY_CART;
    }
    const parsed = JSON.parse(raw) as Partial<CartState>;
    if (!parsed || !Array.isArray(parsed.items)) {
      return EMPTY_CART;
    }
    const validItems = parsed.items
      .map(sanitizeCartItem)
      .filter((item): item is CartItem => item !== null);
    if (validItems.length === 0) {
      return EMPTY_CART;
    }
    return {
      centreId: typeof parsed.centreId === 'string' ? parsed.centreId : null,
      items: validItems,
    };
  } catch (err) {
    console.warn('Could not restore cart from localStorage:', err);
    return EMPTY_CART;
  }
}

export function saveCartToStorage(cart: CartState): void {
  try {
    if (cart.items.length === 0) {
      window.localStorage.removeItem(CART_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    console.warn('Could not persist cart to localStorage:', err);
  }
}

interface AddItemPayload {
  centreId: string;
  mealId: string;
  name: string;
  unitPrice: number;
}

interface UpdateQuantityPayload {
  mealId: string;
  quantity: number;
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: EMPTY_CART,
  reducers: {
    addItem(state, action: PayloadAction<AddItemPayload>) {
      const { centreId, mealId, name, unitPrice } = action.payload;
      if (state.centreId && state.centreId !== centreId && state.items.length > 0) {
        state.items = [];
      }
      state.centreId = centreId;

      const existing = state.items.find((item) => item.mealId === mealId);
      if (existing) {
        existing.quantity = Math.min(MAX_ITEM_QUANTITY, existing.quantity + 1);
      } else {
        state.items.push({ mealId, name, unitPrice, quantity: 1 });
      }
    },
    updateQuantity(state, action: PayloadAction<UpdateQuantityPayload>) {
      const { mealId, quantity } = action.payload;
      const index = state.items.findIndex((item) => item.mealId === mealId);
      if (index === -1) {
        return;
      }
      if (quantity <= 0) {
        state.items.splice(index, 1);
        if (state.items.length === 0) {
          state.centreId = null;
        }
        return;
      }
      state.items[index].quantity = Math.min(MAX_ITEM_QUANTITY, Math.floor(quantity));
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.mealId !== action.payload);
      if (state.items.length === 0) {
        state.centreId = null;
      }
    },
    clearCart(state) {
      state.centreId = null;
      state.items = [];
    },
  },
});

export const { addItem, updateQuantity, removeItem, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartCentreId = (state: { cart: CartState }) => state.cart.centreId;
export const selectCartItemCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
