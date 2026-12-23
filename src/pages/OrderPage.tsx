import { useCallback, useEffect, useRef, useState } from 'react';
import { getCentres, getMeals } from '../api/mealsApi';
import { getErrorMessage, type Centre, type Meal } from '../types/domain';
import { CentreSelector } from '../components/meals/CentreSelector';
import { MealSearch } from '../components/meals/MealSearch';
import { MealsList } from '../components/meals/MealsList';
import { NetworkBanner } from '../components/ui/NetworkBanner';

export function OrderPage() {
  const [centres, setCentres] = useState<Centre[]>([]);
  const [selectedCentreId, setSelectedCentreId] = useState('');
  const [centresLoading, setCentresLoading] = useState(true);
  const [centresError, setCentresError] = useState<string | null>(null);

  const [meals, setMeals] = useState<Meal[]>([]);
  const [mealsLoading, setMealsLoading] = useState(false);
  const [mealsError, setMealsError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Guards against out-of-order responses when switching pilgrim centres rapidly
  const mealsRequestIdRef = useRef(0);

  const loadCentres = useCallback(async () => {
    setCentresLoading(true);
    setCentresError(null);
    try {
      const data = await getCentres();
      setCentres(data);
      setSelectedCentreId((prev) => (prev && data.some((c) => c.id === prev) ? prev : data[0]?.id ?? ''));
    } catch (err) {
      setCentresError(getErrorMessage(err, 'Unable to load pilgrim centres.'));
    } finally {
      setCentresLoading(false);
    }
  }, []);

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

  useEffect(() => {
    void loadCentres();
  }, [loadCentres]);

  useEffect(() => {
    if (selectedCentreId) {
      void loadMeals(selectedCentreId);
    }
  }, [selectedCentreId, loadMeals]);

  const handleCentreChange = (centreId: string) => {
    setSelectedCentreId(centreId);
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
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
        <section aria-labelledby="meals-heading" className="space-y-4">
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
      )}
    </div>
  );
}
