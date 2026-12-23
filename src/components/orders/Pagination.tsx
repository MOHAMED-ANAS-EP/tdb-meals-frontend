import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export function Pagination({
  page,
  pageSize,
  total,
  totalPages,
  onPageChange,
  disabled = false,
}: PaginationProps) {
  const { t } = useI18n();
  if (total === 0) {
    return null;
  }

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);

  return (
    <nav
      aria-label="Orders pagination"
      className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#E7E0D4] bg-white px-4 py-3 shadow-xs sm:flex-row"
    >
      <p className="tabular-nums text-xs font-medium text-[#57534E]">
        Showing <span className="font-semibold text-[#1C1917]">{start}</span>–
        <span className="font-semibold text-[#1C1917]">{end}</span> of{' '}
        <span className="font-semibold text-[#1C1917]">{total}</span> orders
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-[#E7E0D4] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] transition hover:bg-[#F3ECE1] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.previous}</span>
        </button>

        <span className="tabular-nums px-2 text-xs font-semibold text-[#1C1917]">
          Page {page} of {totalPages}
        </span>

        <button
          type="button"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-[#E7E0D4] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] transition hover:bg-[#F3ECE1] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{t.next}</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
