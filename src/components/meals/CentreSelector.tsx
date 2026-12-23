import { MapPin } from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import type { Centre } from '../../types/domain';

interface CentreSelectorProps {
  centres: Centre[];
  selectedCentreId: string;
  onSelect: (centreId: string) => void;
  disabled?: boolean;
}

export function CentreSelector({
  centres,
  selectedCentreId,
  onSelect,
  disabled = false,
}: CentreSelectorProps) {
  const { t } = useI18n();
  const selected = centres.find((c) => c.id === selectedCentreId);

  return (
    <div className="w-full sm:max-w-sm">
      <label
        htmlFor="centre-select"
        className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#1C1917]"
      >
        <MapPin className="h-4 w-4 text-[#7A1F1F]" aria-hidden="true" />
        <span>{t.pilgrimCentre}</span>
      </label>
      <select
        id="centre-select"
        value={selectedCentreId}
        disabled={disabled || centres.length === 0}
        onChange={(event) => onSelect(event.target.value)}
        aria-describedby={selected ? 'centre-description' : undefined}
        className="w-full rounded-xl border border-[#E7E0D4] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1C1917] shadow-xs transition hover:border-[#C9BFA9] disabled:cursor-not-allowed disabled:bg-stone-100"
      >
        {centres.map((centre) => (
          <option key={centre.id} value={centre.id}>
            {centre.name} ({centre.district})
          </option>
        ))}
      </select>
      {selected && (
        <p id="centre-description" className="mt-1.5 text-xs text-[#57534E]">
          {selected.description}
        </p>
      )}
    </div>
  );
}
