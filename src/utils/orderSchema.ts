import * as yup from 'yup';
import { getTodayLocalISO, isPastDate, isValidISODate } from './date';
import { normalizePhone } from './phone';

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
      .trim()
      .required('Pilgrim name is required.')
      .min(2, 'Enter at least 2 characters for the name.')
      .max(80, 'Name must be 80 characters or fewer.'),
    phone: yup
      .string()
      .trim()
      .required('Phone number is required.')
      .test(
        'valid-indian-mobile',
        'Enter a valid 10-digit Indian mobile number.',
        (value) => {
          if (!value) return false;
          const normalized = normalizePhone(value);
          return /^[6-9]\d{9}$/.test(normalized);
        },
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
      }),
  });
}
