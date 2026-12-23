import { SearchX } from 'lucide-react';
import type { Meal } from '../../types/domain';
import { NetworkBanner } from '../ui/NetworkBanner';
import { MealCard } from './MealCard';

interface MealsListProps {
  meals: Meal[];
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onClearSearch: () => void;
}

function MealsSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <span className="sr-only">Loading vegetarian meals…</span>
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-[#E7E0D4] bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <div className="h-4 w-24 rounded bg-stone-200" />
            <div className="h-5 w-12 rounded bg-stone-200" />
          </div>
          <div className="mt-4 h-5 w-2/3 rounded bg-stone-200" />
          <div className="mt-2 h-4 w-full rounded bg-stone-100" />
          <div className="mt-1.5 h-4 w-5/6 rounded bg-stone-100" />
          <div className="mt-5 h-3 w-1/2 rounded bg-stone-100" />
        </div>
      ))}
    </div>
  );
}

export function MealsList({
  meals,
  searchQuery,
  isLoading,
  error,
  onRetry,
  onClearSearch,
}: MealsListProps) {
  if (isLoading) {
    return <MealsSkeleton />;
  }

  if (error) {
    return (
      <NetworkBanner
        title="Could not load meals"
        message={error}
        onRetry={onRetry}
        retryLabel="Try again"
      />
    );
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const activeMeals = meals.filter((meal) => meal.active);
  const filteredMeals = normalizedQuery
    ? activeMeals.filter((meal) => meal.name.toLowerCase().includes(normalizedQuery))
    : activeMeals;

  if (activeMeals.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E7E0D4] bg-white p-10 text-center">
        <SearchX className="mx-auto h-10 w-10 text-stone-400" aria-hidden="true" />
        <h3 className="mt-3 text-base font-semibold text-[#1C1917]">No meals available</h3>
        <p className="mt-1 text-sm text-[#57534E]">
          There are currently no active vegetarian meal coupons offered at this centre.
        </p>
      </div>
    );
  }

  if (filteredMeals.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E7E0D4] bg-white p-10 text-center">
        <SearchX className="mx-auto h-10 w-10 text-stone-400" aria-hidden="true" />
        <h3 className="mt-3 text-base font-semibold text-[#1C1917]">
          No meals match &ldquo;{searchQuery.trim()}&rdquo;
        </h3>
        <p className="mt-1 text-sm text-[#57534E]">
          Try another keyword such as &ldquo;Lunch&rdquo;, &ldquo;Breakfast&rdquo;, or &ldquo;Dinner&rdquo;.
        </p>
        <button
          type="button"
          onClick={onClearSearch}
          className="mt-4 inline-flex items-center rounded-lg bg-[#7A1F1F] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#5E1616]"
        >
          Clear search
        </button>
      </div>
    );
  }

  const resultSummary = normalizedQuery
    ? `Showing ${filteredMeals.length} ${filteredMeals.length === 1 ? 'meal' : 'meals'} matching "${searchQuery.trim()}"`
    : `Showing ${filteredMeals.length} active ${filteredMeals.length === 1 ? 'meal' : 'meals'}`;

  return (
    <div className="space-y-3">
      <p role="status" aria-live="polite" className="text-xs font-medium text-[#57534E]">
        {resultSummary}
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredMeals.map((meal) => (
          <MealCard key={meal.id} meal={meal} />
        ))}
      </div>
    </div>
  );
}
