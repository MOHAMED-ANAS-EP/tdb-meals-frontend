import { Clock, Minus, Plus } from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import { MAX_ITEM_QUANTITY, addItem, selectCartItems, updateQuantity } from '../../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import type { Meal } from '../../types/domain';
import { formatINR } from '../../utils/currency';
import { VegBadge } from '../ui/VegBadge';

interface MealCardProps {
  meal: Meal;
}

export function MealCard({ meal }: MealCardProps) {
  const { t } = useI18n();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const cartItem = cartItems.find((item) => item.mealId === meal.id);
  const quantity = cartItem?.quantity ?? 0;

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

        {quantity === 0 ? (
          <button
            type="button"
            aria-label={`Add ${meal.name} to cart`}
            onClick={() =>
              dispatch(
                addItem({
                  centreId: meal.centreId,
                  mealId: meal.id,
                  name: meal.name,
                  unitPrice: meal.price,
                }),
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#7A1F1F] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#5E1616]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.add}</span>
          </button>
        ) : (
          <div className="inline-flex items-center rounded-lg border border-[#7A1F1F]/30 bg-[#FEF2F2]">
            <button
              type="button"
              aria-label={`Decrease ${meal.name} quantity`}
              onClick={() => dispatch(updateQuantity({ mealId: meal.id, quantity: quantity - 1 }))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-l-lg text-[#7A1F1F] transition hover:bg-[#FDE8E8]"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="tabular-nums min-w-7 text-center text-xs font-bold text-[#7A1F1F]">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase ${meal.name} quantity`}
              disabled={quantity >= MAX_ITEM_QUANTITY}
              onClick={() => dispatch(updateQuantity({ mealId: meal.id, quantity: quantity + 1 }))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-r-lg text-[#7A1F1F] transition hover:bg-[#FDE8E8] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
