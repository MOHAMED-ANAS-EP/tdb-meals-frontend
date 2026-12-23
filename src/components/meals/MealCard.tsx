import { Clock } from 'lucide-react';
import type { Meal } from '../../types/domain';
import { formatINR } from '../../utils/currency';
import { VegBadge } from '../ui/VegBadge';

interface MealCardProps {
  meal: Meal;
}

export function MealCard({ meal }: MealCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E7E0D4] bg-white p-4 shadow-xs transition hover:border-[#C9BFA9] hover:shadow-sm sm:p-5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <VegBadge />
            <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
              {meal.category}
            </span>
          </div>
          <p className="tabular-nums shrink-0 text-lg font-bold text-[#7A1F1F]">
            {formatINR(meal.price)}
          </p>
        </div>

        <h3 className="mt-3 text-base font-semibold text-[#1C1917]">{meal.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-[#57534E]">{meal.description}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3ECE1] pt-3">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E]">
          <Clock className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
          <span>{meal.servingWindow}</span>
        </p>
      </div>
    </article>
  );
}
