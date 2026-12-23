import { useI18n } from '../../i18n/LanguageContext';
import type { Order } from '../../types/domain';
import { formatINR } from '../../utils/currency';
import { formatDisplayDate } from '../../utils/date';
import { formatPhoneDisplay } from '../../utils/phone';
import { StatusBadge } from '../ui/StatusBadge';

interface OrdersTableProps {
  orders: Order[];
  cancellingOrderId: string | null;
  onRequestCancel: (order: Order) => void;
}

function summarizeMeals(order: Order): string {
  return order.items.map((item) => `${item.quantity} × ${item.mealName}`).join(', ');
}

export function OrdersTable({ orders, cancellingOrderId, onRequestCancel }: OrdersTableProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-3">
      {/* Mobile & small tablet stacked cards (zero horizontal overflow at 360px) */}
      <ul className="space-y-3 md:hidden" aria-label="Orders list">
        {orders.map((order) => (
          <li
            key={order.id}
            data-testid={`order-card-${order.orderNumber}`}
            className="rounded-2xl border border-[#E7E0D4] bg-white p-4 shadow-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="tabular-nums text-xs font-semibold text-[#7A1F1F]">
                  {order.orderNumber}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#1C1917]">{order.pilgrimName}</p>
                <p className="tabular-nums text-xs text-[#57534E]">
                  {formatPhoneDisplay(order.phone)}
                </p>
              </div>
              <StatusBadge status={order.status} />
            </div>

            <div className="mt-3 space-y-1 border-t border-[#F3ECE1] pt-3 text-xs text-[#57534E]">
              <p>
                <span className="font-medium text-[#1C1917]">Date:</span>{' '}
                <span className="tabular-nums">{formatDisplayDate(order.mealDate)}</span>
              </p>
              <p>
                <span className="font-medium text-[#1C1917]">Meals:</span> {summarizeMeals(order)}
              </p>
              <p className="truncate">
                <span className="font-medium text-[#1C1917]">Hall:</span> {order.diningHallName}
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#F3ECE1] pt-3">
              <p className="tabular-nums text-base font-bold text-[#1C1917]">
                {formatINR(order.totalAmount)}
              </p>
              {order.status === 'CONFIRMED' && (
                <button
                  type="button"
                  disabled={cancellingOrderId === order.id}
                  onClick={() => onRequestCancel(order)}
                  aria-label={`Cancel order ${order.orderNumber}`}
                  className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#B91C1C] transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {cancellingOrderId === order.id ? t.cancelling : t.cancelOrder}
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-2xl border border-[#E7E0D4] bg-white shadow-xs md:block">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E7E0D4] bg-[#FAF7F2] text-xs font-semibold uppercase tracking-wide text-[#57534E]">
              <th scope="col" className="px-4 py-3">Order & Date</th>
              <th scope="col" className="px-4 py-3">Pilgrim</th>
              <th scope="col" className="px-4 py-3">Meal Types</th>
              <th scope="col" className="px-4 py-3 text-right">Total</th>
              <th scope="col" className="px-4 py-3">Status</th>
              <th scope="col" className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3ECE1]">
            {orders.map((order) => (
              <tr
                key={order.id}
                data-testid={`order-row-${order.orderNumber}`}
                className="transition hover:bg-[#FAF7F2]/60"
              >
                <td className="px-4 py-3.5 align-top">
                  <p className="tabular-nums font-semibold text-[#7A1F1F]">{order.orderNumber}</p>
                  <p className="tabular-nums mt-0.5 text-xs text-[#57534E]">
                    {formatDisplayDate(order.mealDate)}
                  </p>
                </td>
                <td className="px-4 py-3.5 align-top">
                  <p className="font-medium text-[#1C1917]">{order.pilgrimName}</p>
                  <p className="tabular-nums mt-0.5 text-xs text-[#57534E]">
                    {formatPhoneDisplay(order.phone)}
                  </p>
                </td>
                <td className="max-w-xs px-4 py-3.5 align-top text-xs leading-relaxed text-[#57534E]">
                  <p className="text-[#1C1917]">{summarizeMeals(order)}</p>
                  <p className="mt-0.5 truncate">{order.diningHallName}</p>
                </td>
                <td className="tabular-nums px-4 py-3.5 text-right align-top font-semibold text-[#1C1917]">
                  {formatINR(order.totalAmount)}
                </td>
                <td className="px-4 py-3.5 align-top">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-4 py-3.5 text-right align-top">
                  {order.status === 'CONFIRMED' ? (
                    <button
                      type="button"
                      disabled={cancellingOrderId === order.id}
                      onClick={() => onRequestCancel(order)}
                      aria-label={`Cancel order ${order.orderNumber}`}
                      className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#B91C1C] transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {cancellingOrderId === order.id ? t.cancelling : t.cancel}
                    </button>
                  ) : (
                    <span className="text-xs text-stone-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
