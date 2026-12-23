import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ClipboardList, SearchX } from 'lucide-react';
import { cancelOrder, getOrders } from '../api/mealsApi';
import {
  getErrorMessage,
  type Order,
  type OrderStatus,
  type PaginatedOrders,
} from '../types/domain';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { NetworkBanner } from '../components/ui/NetworkBanner';
import { OrdersFilters } from '../components/orders/OrdersFilters';
import { OrdersTable } from '../components/orders/OrdersTable';
import { Pagination } from '../components/orders/Pagination';

const ALLOWED_STATUSES: ReadonlyArray<OrderStatus | 'ALL'> = ['ALL', 'CONFIRMED', 'CANCELLED'];
const ALLOWED_PAGE_SIZES = [5, 10, 20];

function parseStatus(raw: string | null): OrderStatus | 'ALL' {
  if (raw && ALLOWED_STATUSES.includes(raw as OrderStatus | 'ALL')) {
    return raw as OrderStatus | 'ALL';
  }
  return 'ALL';
}

function parsePositiveInt(raw: string | null, fallback: number): number {
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 1) {
    return fallback;
  }
  return num;
}

function parsePageSize(raw: string | null): number {
  const parsed = parsePositiveInt(raw, 10);
  return ALLOWED_PAGE_SIZES.includes(parsed) ? parsed : 10;
}

export function OrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const dateFilter = searchParams.get('date') ?? '';
  const statusFilter = parseStatus(searchParams.get('status'));
  const phoneFilter = searchParams.get('phone') ?? '';
  const page = parsePositiveInt(searchParams.get('page'), 1);
  const pageSize = parsePageSize(searchParams.get('pageSize'));

  const [data, setData] = useState<PaginatedOrders>({
    items: [],
    total: 0,
    page: 1,
    pageSize: 10,
    totalPages: 1,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [orderToCancel, setOrderToCancel] = useState<Order | null>(null);
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(null);
  const [cancelError, setCancelError] = useState<string | null>(null);
  const [cancelNotice, setCancelNotice] = useState<string | null>(null);

  const requestIdRef = useRef(0);
  const skipNextFetchRef = useRef(false);

  const updateParams = useCallback(
    (updates: Partial<{ date: string; status: OrderStatus | 'ALL'; phone: string; page: number; pageSize: number }>) => {
      const next = new URLSearchParams(searchParams);

      if ('date' in updates) {
        if (updates.date) next.set('date', updates.date);
        else next.delete('date');
      }
      if ('status' in updates) {
        if (updates.status && updates.status !== 'ALL') next.set('status', updates.status);
        else next.delete('status');
      }
      if ('phone' in updates) {
        if (updates.phone) next.set('phone', updates.phone);
        else next.delete('phone');
      }
      if ('pageSize' in updates) {
        if (updates.pageSize && updates.pageSize !== 10) next.set('pageSize', String(updates.pageSize));
        else next.delete('pageSize');
      }
      if ('page' in updates) {
        if (updates.page && updates.page > 1) next.set('page', String(updates.page));
        else next.delete('page');
      }

      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  const loadOrders = useCallback(async () => {
    if (skipNextFetchRef.current) {
      skipNextFetchRef.current = false;
      return;
    }
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    setIsLoading(true);
    setError(null);
    try {
      const result = await getOrders({
        date: dateFilter || undefined,
        status: statusFilter,
        phone: phoneFilter || undefined,
        page,
        pageSize,
      });
      if (requestIdRef.current === requestId) {
        setData(result);
        if (result.page !== page) {
          // Canonicalize URL without firing a redundant second fetch for the same clamped page
          skipNextFetchRef.current = true;
          updateParams({ page: result.page });
        }
      }
    } catch (err) {
      if (requestIdRef.current === requestId) {
        setError(getErrorMessage(err, 'Unable to load orders.'));
      }
    } finally {
      if (requestIdRef.current === requestId) {
        setIsLoading(false);
      }
    }
  }, [dateFilter, statusFilter, phoneFilter, page, pageSize, updateParams]);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  const handleConfirmCancel = async () => {
    if (!orderToCancel) {
      return;
    }
    const target = orderToCancel;
    setCancellingOrderId(target.id);
    setCancelError(null);
    setCancelNotice(null);

    try {
      const updated = await cancelOrder(target.id);
      setData((prev) => ({
        ...prev,
        items: prev.items.map((item) => (item.id === updated.id ? updated : item)),
      }));
      setCancelNotice(`Order ${updated.orderNumber} has been marked as cancelled.`);
      setOrderToCancel(null);
    } catch (err) {
      setCancelError(getErrorMessage(err, 'Could not cancel this order. Please try again.'));
      setOrderToCancel(null);
    } finally {
      setCancellingOrderId(null);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#E7E0D4] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]"
            aria-hidden="true"
          >
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#1C1917] sm:text-2xl">
              Dining Hall Staff Orders
            </h1>
            <p className="mt-1 text-sm text-[#57534E]">
              Look up pre-ordered meal coupons by date, status, or pilgrim phone number. Filters and
              page position are preserved in the URL across refreshes.
            </p>
          </div>
        </div>
      </section>

      <OrdersFilters
        date={dateFilter}
        status={statusFilter}
        phone={phoneFilter}
        pageSize={pageSize}
        onDateChange={(value) => updateParams({ date: value, page: 1 })}
        onStatusChange={(value) => updateParams({ status: value, page: 1 })}
        onPhoneChange={(value) => updateParams({ phone: value, page: 1 })}
        onPageSizeChange={(value) => updateParams({ pageSize: value, page: 1 })}
        onClear={() => setSearchParams({}, { replace: true })}
      />

      {cancelError && (
        <NetworkBanner
          title="Cancellation failed"
          message={cancelError}
        />
      )}

      {cancelNotice && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-[#92400E]"
        >
          {cancelNotice}
        </div>
      )}

      {isLoading ? (
        <div
          role="status"
          aria-live="polite"
          aria-busy="true"
          className="space-y-3 rounded-2xl border border-[#E7E0D4] bg-white p-6"
        >
          <span className="sr-only">Loading orders…</span>
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-12 animate-pulse rounded-lg bg-stone-100" />
          ))}
        </div>
      ) : error ? (
        <NetworkBanner
          title="Could not load orders"
          message={error}
          onRetry={() => void loadOrders()}
          retryLabel="Try again"
        />
      ) : data.items.length === 0 ? (
        <div className="rounded-2xl border border-[#E7E0D4] bg-white p-10 text-center">
          <SearchX className="mx-auto h-10 w-10 text-stone-400" aria-hidden="true" />
          <h2 className="mt-3 text-base font-semibold text-[#1C1917]">No matching orders</h2>
          <p className="mt-1 text-sm text-[#57534E]">
            Try adjusting the date, status, or phone search filters.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <OrdersTable
            orders={data.items}
            cancellingOrderId={cancellingOrderId}
            onRequestCancel={(order) => {
              setCancelError(null);
              setCancelNotice(null);
              setOrderToCancel(order);
            }}
          />
          <Pagination
            page={data.page}
            pageSize={data.pageSize}
            total={data.total}
            totalPages={data.totalPages}
            onPageChange={(nextPage) => updateParams({ page: nextPage })}
            disabled={isLoading}
          />
        </div>
      )}

      <ConfirmDialog
        open={Boolean(orderToCancel)}
        title="Cancel this meal coupon order?"
        description={
          orderToCancel
            ? `Order ${orderToCancel.orderNumber} for ${orderToCancel.pilgrimName} will be marked as cancelled. This action cannot be undone.`
            : ''
        }
        confirmLabel="Yes, cancel order"
        cancelLabel="Keep order"
        tone="danger"
        isBusy={Boolean(cancellingOrderId)}
        onConfirm={() => void handleConfirmCancel()}
        onCancel={() => {
          if (!cancellingOrderId) {
            setOrderToCancel(null);
          }
        }}
      />
    </div>
  );
}
