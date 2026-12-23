import { useEffect, useMemo, useRef, type ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { AlertCircle, CalendarDays, Loader2, Phone, User, Utensils } from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import { selectCartItemCount } from '../../store/cartSlice';
import { useAppSelector } from '../../store/hooks';
import type { DiningHall } from '../../types/domain';
import { getMaxBookingDateISO, getTodayLocalISO } from '../../utils/date';
import { createOrderSchema, type OrderFormValues } from '../../utils/orderSchema';
import { normalizePhone } from '../../utils/phone';
import { NetworkBanner } from '../ui/NetworkBanner';

interface OrderFormProps {
  diningHalls: DiningHall[];
  hallsLoading: boolean;
  hallsError: string | null;
  onRetryHalls: () => void;
  isSubmitting: boolean;
  submitError: string | null;
  onValidSubmit: (values: OrderFormValues, hall: DiningHall) => Promise<void>;
}

export function OrderForm({
  diningHalls,
  hallsLoading,
  hallsError,
  onRetryHalls,
  isSubmitting,
  submitError,
  onValidSubmit,
}: OrderFormProps) {
  const { t } = useI18n();
  const itemCount = useAppSelector(selectCartItemCount);
  const submittingGuardRef = useRef(false);
  const todayISO = getTodayLocalISO();
  const maxDateISO = getMaxBookingDateISO();

  const hallIds = useMemo(() => diningHalls.map((h) => h.id), [diningHalls]);
  const schema = useMemo(() => createOrderSchema(hallIds), [hallIds]);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors, submitCount },
  } = useForm<OrderFormValues>({
    resolver: yupResolver(schema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    shouldFocusError: true,
    defaultValues: {
      pilgrimName: '',
      phone: '',
      diningHallId: '',
      mealDate: todayISO,
    },
  });

  const errorEntries = Object.entries(errors);

  // Reset dining hall selection if it no longer belongs to the active centre
  useEffect(() => {
    const currentHall = getValues('diningHallId');
    if (currentHall && !diningHalls.some((hall) => hall.id === currentHall)) {
      setValue('diningHallId', '', { shouldValidate: false });
    }
  }, [diningHalls, getValues, setValue]);

  const submitHandler = handleSubmit(async (values) => {
    // Synchronous ref guard prevents duplicate requests from rapid same-tick double clicks
    if (submittingGuardRef.current || isSubmitting || itemCount === 0) {
      return;
    }
    const hall = diningHalls.find((h) => h.id === values.diningHallId);
    if (!hall) {
      return;
    }

    submittingGuardRef.current = true;
    try {
      await onValidSubmit(values, hall);
    } finally {
      submittingGuardRef.current = false;
    }
  });

  const inputBaseClass = (hasError: boolean) =>
    [
      'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1C1917] shadow-xs transition placeholder:text-stone-400 disabled:cursor-not-allowed disabled:bg-stone-100',
      hasError
        ? 'border-[#B91C1C] bg-red-50/30 focus:border-[#B91C1C]'
        : 'border-[#E7E0D4] hover:border-[#C9BFA9]',
    ].join(' ');

  return (
    <form
      onSubmit={(event) => {
        void submitHandler(event);
      }}
      noValidate
      aria-labelledby="order-form-heading"
      aria-busy={isSubmitting}
      className="rounded-2xl border border-[#E7E0D4] bg-white p-5 shadow-xs"
    >
      <h2 id="order-form-heading" className="text-base font-semibold text-[#1C1917]">
        {t.formHeading}
      </h2>
      <p className="mt-1 text-xs text-[#57534E]">{t.formSubtitle}</p>

      {hallsError && (
        <div className="mt-4">
          <NetworkBanner
            title="Could not load dining halls"
            message={hallsError}
            onRetry={onRetryHalls}
            isRetrying={hallsLoading}
          />
        </div>
      )}

      {submitCount > 0 && errorEntries.length > 0 && (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-[#991B1B]"
        >
          Please fix {errorEntries.length} {errorEntries.length === 1 ? 'field' : 'fields'} highlighted below before placing your order.
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-[#991B1B]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
          <div>
            <p className="font-semibold">Order could not be placed</p>
            <p className="mt-0.5">{submitError} Your cart and details are saved—please try again.</p>
          </div>
        </div>
      )}

      <div className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="pilgrim-name"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1C1917]"
          >
            <User className="h-3.5 w-3.5 text-[#7A1F1F]" aria-hidden="true" />
            <span>{t.pilgrimName}</span>
          </label>
          <input
            id="pilgrim-name"
            type="text"
            autoComplete="name"
            disabled={isSubmitting}
            placeholder={t.pilgrimNamePlaceholder}
            aria-invalid={Boolean(errors.pilgrimName)}
            aria-describedby={errors.pilgrimName ? 'pilgrim-name-error' : undefined}
            className={inputBaseClass(Boolean(errors.pilgrimName))}
            {...register('pilgrimName')}
          />
          {errors.pilgrimName && (
            <p id="pilgrim-name-error" role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
              {errors.pilgrimName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="pilgrim-phone"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1C1917]"
          >
            <Phone className="h-3.5 w-3.5 text-[#7A1F1F]" aria-hidden="true" />
            <span>{t.phoneNumber}</span>
          </label>
          <input
            id="pilgrim-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={14}
            disabled={isSubmitting}
            placeholder={t.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'pilgrim-phone-error' : undefined}
            className={inputBaseClass(Boolean(errors.phone))}
            {...register('phone', {
              onChange: (event: ChangeEvent<HTMLInputElement>) => {
                // Immediately strip letters and symbols; smart-strip +91/0 prefixes on paste
                const cleaned = normalizePhone(event.target.value).slice(0, 10);
                event.target.value = cleaned;
              },
            })}
          />
          {errors.phone && (
            <p id="pilgrim-phone-error" role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="dining-hall"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1C1917]"
          >
            <Utensils className="h-3.5 w-3.5 text-[#7A1F1F]" aria-hidden="true" />
            <span>{t.diningHall}</span>
          </label>
          <select
            id="dining-hall"
            disabled={isSubmitting || hallsLoading || diningHalls.length === 0}
            aria-invalid={Boolean(errors.diningHallId)}
            aria-describedby={errors.diningHallId ? 'dining-hall-error' : undefined}
            className={inputBaseClass(Boolean(errors.diningHallId))}
            {...register('diningHallId')}
          >
            <option value="">
              {hallsLoading ? t.loadingDiningHalls : t.selectDiningHall}
            </option>
            {diningHalls.map((hall) => (
              <option key={hall.id} value={hall.id}>
                {hall.name}
              </option>
            ))}
          </select>
          {errors.diningHallId && (
            <p id="dining-hall-error" role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
              {errors.diningHallId.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="meal-date"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1C1917]"
          >
            <CalendarDays className="h-3.5 w-3.5 text-[#7A1F1F]" aria-hidden="true" />
            <span>{t.mealDate}</span>
          </label>
          <input
            id="meal-date"
            type="date"
            min={todayISO}
            max={maxDateISO}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.mealDate)}
            aria-describedby={errors.mealDate ? 'meal-date-error' : undefined}
            className={inputBaseClass(Boolean(errors.mealDate))}
            {...register('mealDate')}
          />
          {errors.mealDate && (
            <p id="meal-date-error" role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
              {errors.mealDate.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={itemCount === 0 || isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7A1F1F] px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#5E1616] disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-600"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>
            {isSubmitting
              ? t.placingOrder
              : itemCount === 0
                ? t.addMealsToOrder
                : t.placeOrder}
          </span>
        </button>
      </div>
    </form>
  );
}
