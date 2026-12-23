import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, CheckCircle2, ClipboardList, MapPin, Utensils } from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import type { Order } from '../../types/domain';
import { formatINR } from '../../utils/currency';
import { formatDisplayDate } from '../../utils/date';
import { formatPhoneDisplay } from '../../utils/phone';

interface OrderConfirmationProps {
  order: Order;
  onPlaceAnother: () => void;
}

export function OrderConfirmation({ order, onPlaceAnother }: OrderConfirmationProps) {
  const { t } = useI18n();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section
      role="status"
      aria-live="polite"
      aria-labelledby="order-confirmed-heading"
      className="mx-auto max-w-2xl rounded-2xl border border-green-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col items-center text-center">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-[#166534]"
          aria-hidden="true"
        >
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1
          id="order-confirmed-heading"
          ref={headingRef}
          tabIndex={-1}
          className="mt-4 text-2xl font-bold tracking-tight text-[#1C1917] outline-none"
        >
          {t.confirmedHeading}
        </h1>
        <p className="mt-1.5 text-sm text-[#57534E]">{t.confirmedSubtitle}</p>

        <div className="mt-5 inline-flex flex-col items-center rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-6 py-3">
          <span className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
            {t.orderNumber}
          </span>
          <span
            data-testid="confirmed-order-number"
            className="tabular-nums mt-0.5 text-xl font-bold tracking-wide text-[#7A1F1F]"
          >
            {order.orderNumber}
          </span>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#F3ECE1] bg-[#FAF7F2]/60 p-4 text-sm sm:grid-cols-2">
        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1F1F]" aria-hidden="true" />
          <div>
            <dt className="text-xs font-medium text-[#57534E]">{t.pilgrimCentre}</dt>
            <dd className="font-semibold text-[#1C1917]">{order.centreName}</dd>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1F1F]" aria-hidden="true" />
          <div>
            <dt className="text-xs font-medium text-[#57534E]">{t.diningHall}</dt>
            <dd data-testid="confirmed-dining-hall" className="font-semibold text-[#1C1917]">
              {order.diningHallName}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1F1F]" aria-hidden="true" />
          <div>
            <dt className="text-xs font-medium text-[#57534E]">{t.mealDate}</dt>
            <dd className="tabular-nums font-semibold text-[#1C1917]">
              {formatDisplayDate(order.mealDate)}
            </dd>
          </div>
        </div>

        <div>
          <dt className="text-xs font-medium text-[#57534E]">{t.pilgrim}</dt>
          <dd className="font-semibold text-[#1C1917]">
            {order.pilgrimName}{' '}
            <span className="tabular-nums font-normal text-[#57534E]">
              ({formatPhoneDisplay(order.phone)})
            </span>
          </dd>
        </div>
      </dl>

      <div className="mt-6">
        <h2 className="text-sm font-semibold text-[#1C1917]">{t.orderSummary}</h2>
        <ul className="mt-2 divide-y divide-[#F3ECE1] rounded-xl border border-[#E7E0D4] px-4">
          {order.items.map((item) => (
            <li key={item.mealId} className="flex items-center justify-between gap-3 py-3 text-sm">
              <div className="min-w-0">
                <p className="font-medium text-[#1C1917]">{item.mealName}</p>
                <p className="tabular-nums text-xs text-[#57534E]">
                  {item.quantity} × {formatINR(item.unitPrice)}
                </p>
              </div>
              <p className="tabular-nums shrink-0 font-semibold text-[#1C1917]">
                {formatINR(item.lineTotal)}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-[#E7E0D4] pt-4">
          <span className="text-sm font-semibold text-[#1C1917]">{t.totalPaid}</span>
          <span
            data-testid="confirmed-order-total"
            className="tabular-nums text-xl font-bold text-[#7A1F1F]"
          >
            {formatINR(order.totalAmount)}
          </span>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onPlaceAnother}
          className="rounded-xl bg-[#7A1F1F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#5E1616]"
        >
          {t.placeAnotherOrder}
        </button>
        <Link
          to="/orders"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E7E0D4] bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1917] transition hover:bg-[#F3ECE1]"
        >
          <ClipboardList className="h-4 w-4 text-[#7A1F1F]" aria-hidden="true" />
          <span>{t.viewStaffOrders}</span>
        </Link>
      </div>
    </section>
  );
}
