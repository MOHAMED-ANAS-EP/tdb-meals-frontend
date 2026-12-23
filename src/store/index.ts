import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    // cart reducer will be registered in P2 (feature/p2-cart-and-order-form)
    _appReady: () => true,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
