import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import {
  MAX_ITEM_QUANTITY,
  clearCart,
  removeItem,
  selectCartItemCount,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} from '../../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { formatINR } from '../../utils/currency';

export function CartPanel() {
  const { t } = useI18n();
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const itemCount = useAppSelector(selectCartItemCount);
  const total = useAppSelector(selectCartTotal);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E7E0D4] bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-[#7A1F1F]" aria-hidden="true" />
          <h2 className="text-base font-semibold text-[#1C1917]">{t.yourCart}</h2>
        </div>
        <p className="mt-3 text-sm text-[#57534E]">{t.cartEmptyHint}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E7E0D4] bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between gap-2 border-b border-[#F3ECE1] pb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-[#7A1F1F]" aria-hidden="true" />
          <h2 className="text-base font-semibold text-[#1C1917]">
            {t.yourCart}{' '}
            <span className="tabular-nums text-sm font-medium text-[#57534E]">({itemCount})</span>
          </h2>
        </div>
        <button
          type="button"
          onClick={() => dispatch(clearCart())}
          className="text-xs font-medium text-[#B91C1C] transition hover:underline"
        >
          {t.clearAll}
        </button>
      </div>

      <ul className="divide-y divide-[#F3ECE1]" aria-label="Cart items">
        {items.map((item) => {
          const lineTotal = item.unitPrice * item.quantity;
          return (
            <li key={item.mealId} className="flex flex-col gap-2.5 py-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1C1917]">{item.name}</p>
                  <p className="tabular-nums text-xs text-[#57534E]">
                    {formatINR(item.unitPrice)} {t.each}
                  </p>
                </div>
                <p className="tabular-nums shrink-0 text-sm font-semibold text-[#1C1917]">
                  {formatINR(lineTotal)}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center rounded-lg border border-[#E7E0D4] bg-[#FAF7F2]">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() =>
                      dispatch(updateQuantity({ mealId: item.mealId, quantity: item.quantity - 1 }))
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-l-lg text-[#1C1917] transition hover:bg-[#EFE7DB]"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span
                    aria-label={`Quantity of ${item.name}`}
                    className="tabular-nums min-w-8 text-center text-sm font-semibold text-[#1C1917]"
                  >
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    disabled={item.quantity >= MAX_ITEM_QUANTITY}
                    onClick={() =>
                      dispatch(updateQuantity({ mealId: item.mealId, quantity: item.quantity + 1 }))
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-r-lg text-[#1C1917] transition hover:bg-[#EFE7DB] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => dispatch(removeItem(item.mealId))}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#B91C1C] transition hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.remove}</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex items-center justify-between border-t border-[#E7E0D4] pt-4">
        <span className="text-sm font-semibold text-[#1C1917]">{t.total}</span>
        <span
          data-testid="cart-total"
          className="tabular-nums text-xl font-bold text-[#7A1F1F]"
        >
          {formatINR(total)}
        </span>
      </div>
    </div>
  );
}
