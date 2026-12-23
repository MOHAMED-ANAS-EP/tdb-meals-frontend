import { useI18n } from '../../i18n/LanguageContext';

interface VegBadgeProps {
  compact?: boolean;
}

/**
 * Standard Indian pure-vegetarian square-and-dot mark with screen-reader label.
 */
export function VegBadge({ compact = false }: VegBadgeProps) {
  const { t } = useI18n();
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166534]">
      <span
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-[1.5px] border-[#166534] bg-white"
        aria-hidden="true"
      >
        <span className="h-2 w-2 rounded-full bg-[#166534]" />
      </span>
      {compact ? <span className="sr-only">{t.pureVeg}</span> : <span>{t.pureVeg}</span>}
    </span>
  );
}
