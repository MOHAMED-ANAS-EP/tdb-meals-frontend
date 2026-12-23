import * as yup from 'yup';
import {
  MAX_ADVANCE_BOOKING_DAYS,
  getMaxBookingDateISO,
  getTodayLocalISO,
  isBeyondMaxBookingWindow,
  isPastDate,
  isValidISODate,
} from './date';
import { isValidIndianMobile } from './phone';

// Allows Unicode letters/marks (English, Malayalam, etc.), spaces, dots, hyphens, and apostrophes
const PILGRIM_NAME_RE = /^[\p{L}][\p{L}\p{M}\s.'-]*$/u;

export function sanitizeName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

export function isValidPilgrimName(raw: string): boolean {
  const cleaned = sanitizeName(raw);
  if (cleaned.length < 2 || cleaned.length > 80) {
    return false;
  }
  return PILGRIM_NAME_RE.test(cleaned);
}

export interface OrderFormValues {
  pilgrimName: string;
  phone: string;
  diningHallId: string;
  mealDate: string;
}

export function createOrderSchema(validHallIds: string[]) {
  return yup.object({
    pilgrimName: yup
      .string()
      .transform((value: string) => (typeof value === 'string' ? sanitizeName(value) : value))
      .required('Pilgrim name is required.')
      .min(2, 'Enter at least 2 characters for the name.')
      .max(80, 'Name must be 80 characters or fewer.')
      .test(
        'valid-pilgrim-name',
        'Name can only contain letters, spaces, dots, hyphens, or apostrophes.',
        (value) => Boolean(value && PILGRIM_NAME_RE.test(value)),
      ),
    phone: yup
      .string()
      .trim()
      .required('Phone number is required.')
      .test(
        'valid-indian-mobile',
        'Enter a valid 10-digit Indian mobile number.',
        (value) => Boolean(value && isValidIndianMobile(value)),
      ),
    diningHallId: yup
      .string()
      .required('Please select a dining hall.')
      .test('hall-belongs-to-centre', 'Please select a valid dining hall for this centre.', (value) => {
        if (!value) return false;
        if (validHallIds.length === 0) return false;
        return validHallIds.includes(value);
      }),
    mealDate: yup
      .string()
      .required('Meal date is required.')
      .test('valid-date', 'Enter a valid meal date.', (value) => Boolean(value && isValidISODate(value)))
      .test('not-in-past', 'Meal date cannot be in the past.', (value) => {
        if (!value || !isValidISODate(value)) return true;
        return !isPastDate(value, getTodayLocalISO());
      })
      .test(
        'within-booking-window',
        `Meal date must be within the next ${MAX_ADVANCE_BOOKING_DAYS} days.`,
        (value) => {
          if (!value || !isValidISODate(value)) return true;
          return !isBeyondMaxBookingWindow(value, getMaxBookingDateISO());
        },
      ),
  });
}
