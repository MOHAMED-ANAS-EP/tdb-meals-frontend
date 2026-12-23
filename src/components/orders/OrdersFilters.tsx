import { CalendarDays, Filter, Phone, RotateCcw } from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import type { OrderStatus } from '../../types/domain';

interface OrdersFiltersProps {
  date: string;
  status: OrderStatus | 'ALL';
  phone: string;
  pageSize: number;
  onDateChange: (value: string) => void;
  onStatusChange: (value: OrderStatus | 'ALL') => void;
  onPhoneChange: (value: string) => void;
  onPageSizeChange: (value: number) => void;
  onClear: () => void;
}

export function OrdersFilters({
  date,
  status,
  phone,
  pageSize,
  onDateChange,
  onStatusChange,
  onPhoneChange,
  onPageSizeChange,
  onClear,
}: OrdersFiltersProps) {
  const { t } = useI18n();
  const hasActiveFilters = Boolean(date || status !== 'ALL' || phone.trim());

  return (
    <section
      aria-label="Filter orders"
      className="rounded-2xl border border-[#E7E0D4] bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="filter-date"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]"
          >
            <CalendarDays className="h-3.5 w-3.5 text-[#7A1F1F]" aria-hidden="true" />
            <span>{t.mealDate}</span>
          </label>
          <input
            id="filter-date"
            type="date"
            value={date}
            onChange={(event) => onDateChange(event.target.value)}
            className="w-full rounded-xl border border-[#E7E0D4] bg-white px-3 py-2 text-sm text-[#1C1917] shadow-xs hover:border-[#C9BFA9]"
          />
        </div>

        <div>
          <label
            htmlFor="filter-status"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]"
          >
            <Filter className="h-3.5 w-3.5 text-[#7A1F1F]" aria-hidden="true" />
            <span>{t.filterStatus}</span>
          </label>
          <select
            id="filter-status"
            value={status}
            onChange={(event) => onStatusChange(event.target.value as OrderStatus | 'ALL')}
            className="w-full rounded-xl border border-[#E7E0D4] bg-white px-3 py-2 text-sm text-[#1C1917] shadow-xs hover:border-[#C9BFA9]"
          >
            <option value="ALL">{t.statusAll}</option>
            <option value="CONFIRMED">{t.statusConfirmed}</option>
            <option value="CANCELLED">{t.statusCancelled}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-phone"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]"
          >
            <Phone className="h-3.5 w-3.5 text-[#7A1F1F]" aria-hidden="true" />
            <span>{t.searchByPhone}</span>
          </label>
          <input
            id="filter-phone"
            type="search"
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(event) =>
              onPhoneChange(event.target.value.replace(/\D/g, '').slice(0, 10))
            }
            placeholder="e.g. 98470"
            className="w-full rounded-xl border border-[#E7E0D4] bg-white px-3 py-2 text-sm text-[#1C1917] shadow-xs placeholder:text-stone-400 hover:border-[#C9BFA9]"
          />
        </div>

        <div>
          <label
            htmlFor="filter-page-size"
            className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
          >
            {t.rowsPerPage}
          </label>
          <select
            id="filter-page-size"
            value={String(pageSize)}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="w-full rounded-xl border border-[#E7E0D4] bg-white px-3 py-2 text-sm text-[#1C1917] shadow-xs hover:border-[#C9BFA9]"
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="5">5</option>
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-3 flex justify-end border-t border-[#F3ECE1] pt-3">
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#7A1F1F] transition hover:bg-[#F3ECE1]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.clearFilters}</span>
          </button>
        </div>
      )}
    </section>
  );
}
