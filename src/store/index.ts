import { configureStore } from '@reduxjs/toolkit';
import {
  cartReducer,
  loadCartFromStorage,
  saveCartToStorage,
  type CartState,
} from './cartSlice';

export function createAppStore(preloadedCart?: CartState) {
  const initialCart = preloadedCart ?? loadCartFromStorage();
  const appStore = configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState: {
      cart: initialCart,
    },
  });

  appStore.subscribe(() => {
    saveCartToStorage(appStore.getState().cart);
  });

  return appStore;
}

export const store = createAppStore();

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
