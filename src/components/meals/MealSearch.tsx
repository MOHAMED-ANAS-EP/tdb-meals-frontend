import { Search, X } from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';

interface MealSearchProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function MealSearch({ value, onChange, disabled = false }: MealSearchProps) {
  const { t } = useI18n();

  return (
    <div className="w-full sm:max-w-sm">
      <label htmlFor="meal-search" className="mb-1.5 block text-sm font-semibold text-[#1C1917]">
        {t.searchMeals}
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
          aria-hidden="true"
        />
        <input
          id="meal-search"
          type="search"
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          placeholder={t.searchMealsPlaceholder}
          className="w-full rounded-xl border border-[#E7E0D4] bg-white py-2.5 pl-10 pr-10 text-sm text-[#1C1917] shadow-xs transition placeholder:text-stone-400 hover:border-[#C9BFA9] disabled:cursor-not-allowed disabled:bg-stone-100"
        />
        {value.length > 0 && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label={t.clearMealSearch}
            className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#57534E] transition hover:bg-stone-100 hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
