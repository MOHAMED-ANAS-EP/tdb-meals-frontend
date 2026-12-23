import { useCallback, useEffect, useRef, useState } from 'react';
import { createOrder, getCentres, getDiningHalls, getMeals } from '../api/mealsApi';
import {
  clearCart,
  selectCartCentreId,
  selectCartItemCount,
  selectCartItems,
} from '../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  getErrorMessage,
  type Centre,
  type DiningHall,
  type Meal,
  type Order,
} from '../types/domain';
import type { OrderFormValues } from '../utils/orderSchema';
import { CentreSelector } from '../components/meals/CentreSelector';
import { MealSearch } from '../components/meals/MealSearch';
import { MealsList } from '../components/meals/MealsList';
import { CartPanel } from '../components/cart/CartPanel';
import { MobileCartBar } from '../components/cart/MobileCartBar';
import { OrderForm } from '../components/cart/OrderForm';
import { OrderConfirmation } from '../components/cart/OrderConfirmation';
import { NetworkBanner } from '../components/ui/NetworkBanner';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';

function generateIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `ord-key-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function OrderPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const cartCentreId = useAppSelector(selectCartCentreId);
  const cartItemCount = useAppSelector(selectCartItemCount);

  const [centres, setCentres] = useState<Centre[]>([]);
  const [selectedCentreId, setSelectedCentreId] = useState('');
  const [pendingCentreId, setPendingCentreId] = useState<string | null>(null);
  const [centresLoading, setCentresLoading] = useState(true);
  const [centresError, setCentresError] = useState<string | null>(null);

  const [meals, setMeals] = useState<Meal[]>([]);
  const [mealsLoading, setMealsLoading] = useState(false);
  const [mealsError, setMealsError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [diningHalls, setDiningHalls] = useState<DiningHall[]>([]);
  const [hallsLoading, setHallsLoading] = useState(false);
  const [hallsError, setHallsError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Guards against out-of-order responses when switching pilgrim centres rapidly
  const mealsRequestIdRef = useRef(0);
  const hallsRequestIdRef = useRef(0);
  const idempotencyDraftRef = useRef<{ fingerprint: string; key: string } | null>(null);

  const loadCentres = useCallback(async () => {
    setCentresLoading(true);
    setCentresError(null);
    try {
      const data = await getCentres();
      setCentres(data);
      setSelectedCentreId((prev) => {
        if (prev && data.some((c) => c.id === prev)) {
          return prev;
        }
        if (cartCentreId && data.some((c) => c.id === cartCentreId)) {
          return cartCentreId;
        }
        return data[0]?.id ?? '';
      });
    } catch (err) {
      setCentresError(getErrorMessage(err, 'Unable to load pilgrim centres.'));
    } finally {
      setCentresLoading(false);
    }
  }, [cartCentreId]);

  const loadMeals = useCallback(async (centreId: string) => {
    if (!centreId) {
      return;
    }
    const requestId = mealsRequestIdRef.current + 1;
    mealsRequestIdRef.current = requestId;

    setMealsLoading(true);
    setMealsError(null);
    try {
      const data = await getMeals(centreId);
      if (mealsRequestIdRef.current === requestId) {
        setMeals(data);
      }
    } catch (err) {
      if (mealsRequestIdRef.current === requestId) {
        setMeals([]);
        setMealsError(getErrorMessage(err, 'Unable to load meals for this centre.'));
      }
    } finally {
      if (mealsRequestIdRef.current === requestId) {
        setMealsLoading(false);
      }
    }
  }, []);

  const loadDiningHalls = useCallback(async (centreId: string) => {
    if (!centreId) {
      return;
    }
    const requestId = hallsRequestIdRef.current + 1;
    hallsRequestIdRef.current = requestId;

    setHallsLoading(true);
    setHallsError(null);
    try {
      const data = await getDiningHalls(centreId);
      if (hallsRequestIdRef.current === requestId) {
        setDiningHalls(data);
      }
    } catch (err) {
      if (hallsRequestIdRef.current === requestId) {
        setDiningHalls([]);
        setHallsError(getErrorMessage(err, 'Unable to load dining halls for this centre.'));
      }
    } finally {
      if (hallsRequestIdRef.current === requestId) {
        setHallsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadCentres();
  }, [loadCentres]);

  useEffect(() => {
    if (selectedCentreId) {
      void loadMeals(selectedCentreId);
      void loadDiningHalls(selectedCentreId);
    }
  }, [selectedCentreId, loadMeals, loadDiningHalls]);

  const handleCentreChange = (centreId: string) => {
    if (centreId === selectedCentreId) {
      return;
    }
    if (cartItemCount > 0 && cartCentreId && cartCentreId !== centreId) {
      setPendingCentreId(centreId);
      return;
    }
    setSelectedCentreId(centreId);
    setSearchQuery('');
  };

  const confirmCentreSwitch = () => {
    if (!pendingCentreId) {
      return;
    }
    dispatch(clearCart());
    setSubmitError(null);
    idempotencyDraftRef.current = null;
    setSelectedCentreId(pendingCentreId);
    setSearchQuery('');
    setPendingCentreId(null);
  };

  const handleSubmitOrder = async (values: OrderFormValues, hall: DiningHall) => {
    const items = cartItems.map((item) => ({
      mealId: item.mealId,
      quantity: item.quantity,
    }));
    const fingerprint = JSON.stringify({
      centreId: selectedCentreId,
      diningHallId: hall.id,
      pilgrimName: values.pilgrimName.trim(),
      phone: values.phone.trim(),
      mealDate: values.mealDate,
      items,
    });

    if (idempotencyDraftRef.current?.fingerprint !== fingerprint) {
      idempotencyDraftRef.current = {
        fingerprint,
        key: generateIdempotencyKey(),
      };
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const order = await createOrder({
        centreId: selectedCentreId,
        diningHallId: hall.id,
        pilgrimName: values.pilgrimName,
        phone: values.phone,
        mealDate: values.mealDate,
        items,
        idempotencyKey: idempotencyDraftRef.current.key,
      });

      setConfirmedOrder(order);
      dispatch(clearCart());
      idempotencyDraftRef.current = null;
    } catch (err) {
      setSubmitError(getErrorMessage(err, 'Unable to place your order.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePlaceAnother = () => {
    setConfirmedOrder(null);
    setSubmitError(null);
    idempotencyDraftRef.current = null;
  };

  if (confirmedOrder) {
    return <OrderConfirmation order={confirmedOrder} onPlaceAnother={handlePlaceAnother} />;
  }

  return (
    <div className={`space-y-6 ${cartItemCount > 0 ? 'pb-20 lg:pb-0' : ''}`}>
      <section className="rounded-2xl border border-[#E7E0D4] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-bold tracking-tight text-[#1C1917] sm:text-2xl">
            Pre-Order Vegetarian Meal Coupons
          </h1>
          <p className="max-w-2xl text-sm text-[#57534E]">
            Choose a Travancore Devaswom Board pilgrim centre to browse available pure vegetarian
            meals and prices. Only active meal types are displayed for ordering.
          </p>
        </div>

        {centresError ? (
          <div className="mt-5">
            <NetworkBanner
              title="Could not load pilgrim centres"
              message={centresError}
              onRetry={() => void loadCentres()}
              isRetrying={centresLoading}
            />
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <CentreSelector
              centres={centres}
              selectedCentreId={selectedCentreId}
              onSelect={handleCentreChange}
              disabled={centresLoading}
            />
            <MealSearch
              value={searchQuery}
              onChange={setSearchQuery}
              disabled={centresLoading || !selectedCentreId}
            />
          </div>
        )}
      </section>

      {!centresError && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <section aria-labelledby="meals-heading" className="space-y-4 lg:col-span-7 xl:col-span-8">
            <div className="flex items-center justify-between gap-3">
              <h2 id="meals-heading" className="text-lg font-semibold text-[#1C1917]">
                Available Meals
              </h2>
            </div>

            <MealsList
              meals={meals}
              searchQuery={searchQuery}
              isLoading={centresLoading || mealsLoading}
              error={mealsError}
              onRetry={() => void loadMeals(selectedCentreId)}
              onClearSearch={() => setSearchQuery('')}
            />
          </section>

          <aside
            id="cart-section"
            aria-label="Cart and order form"
            className="space-y-5 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4"
          >
            <CartPanel />
            <OrderForm
              diningHalls={diningHalls}
              hallsLoading={hallsLoading}
              hallsError={hallsError}
              onRetryHalls={() => void loadDiningHalls(selectedCentreId)}
              isSubmitting={isSubmitting}
              submitError={submitError}
              onValidSubmit={handleSubmitOrder}
            />
          </aside>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingCentreId)}
        title="Switch pilgrim centre?"
        description="Your cart contains meals from another centre. Switching centres will clear your current cart so an order stays at one dining location."
        confirmLabel="Clear cart & switch"
        cancelLabel="Keep current centre"
        tone="primary"
        onConfirm={confirmCentreSwitch}
        onCancel={() => setPendingCentreId(null)}
      />

      <MobileCartBar />
    </div>
  );
}
