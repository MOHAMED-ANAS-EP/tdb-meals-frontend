import { useI18n } from '../../i18n/LanguageContext';
import type { OrderStatus } from '../../types/domain';

interface StatusBadgeProps {
  status: OrderStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { t } = useI18n();

  if (status === 'CANCELLED') {
    return (
      <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-[#991B1B]">
        {t.statusCancelled}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-[#166534]">
      {t.statusConfirmed}
    </span>
  );
}
