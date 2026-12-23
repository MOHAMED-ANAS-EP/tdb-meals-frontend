import { ArrowDown, ShoppingBag } from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import { selectCartItemCount, selectCartTotal } from '../../store/cartSlice';
import { useAppSelector } from '../../store/hooks';
import { formatINR } from '../../utils/currency';

export function MobileCartBar() {
  const { t } = useI18n();
  const itemCount = useAppSelector(selectCartItemCount);
  const total = useAppSelector(selectCartTotal);

  if (itemCount === 0) {
    return null;
  }

  const handleJumpToCart = () => {
    const cartSection = document.getElementById('cart-section');
    if (cartSection) {
      cartSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const heading = cartSection.querySelector('h2');
      if (heading instanceof HTMLElement) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    }
  };

  return (
    <div
      data-testid="mobile-cart-bar"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-[#E7E0D4] bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(28,25,23,0.08)] backdrop-blur lg:hidden"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#92400E]"
            aria-hidden="true"
          >
            <ShoppingBag className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="tabular-nums truncate text-xs font-medium text-[#57534E]">
              {itemCount} {itemCount === 1 ? t.mealInCart : t.mealsInCart}
            </p>
            <p className="tabular-nums text-sm font-bold text-[#7A1F1F]">{formatINR(total)}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleJumpToCart}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#7A1F1F] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#5E1616]"
        >
          <span>{t.viewCart}</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
