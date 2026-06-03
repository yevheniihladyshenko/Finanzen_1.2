import type { AppLanguage } from '../i18n';
import { getLocale } from '../i18n';
import { readStorageValue } from '../../utils/browserStorage';

export type PeriodValue = {
  year: number;
  month: number;
};

export function getCurrentPeriod(): PeriodValue {
  const currentDate = new Date();

  return {
    year: currentDate.getFullYear(),
    month: currentDate.getMonth(),
  };
}

export function formatPeriodStorageValue(period: PeriodValue) {
  return `${period.year}-${String(period.month + 1).padStart(2, '0')}`;
}

export function loadSelectedPeriod(storageKey: string): PeriodValue {
  const savedPeriod = readStorageValue(storageKey);

  if (!savedPeriod) {
    return getCurrentPeriod();
  }

  const [rawYear, rawMonth] = savedPeriod.split('-');
  const year = Number(rawYear);
  const month = Number(rawMonth) - 1;

  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 0 || month > 11) {
    return getCurrentPeriod();
  }

  return { year, month };
}

export function shiftPeriod(period: PeriodValue, offset: number): PeriodValue {
  const shiftedDate = new Date(period.year, period.month + offset, 1);

  return {
    year: shiftedDate.getFullYear(),
    month: shiftedDate.getMonth(),
  };
}

export function isSamePeriod(operationDate: string, period: PeriodValue) {
  const date = new Date(operationDate);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  return date.getFullYear() === period.year && date.getMonth() === period.month;
}

export function formatPeriodLabel(period: PeriodValue, language: AppLanguage) {
  return new Intl.DateTimeFormat(getLocale(language), {
    month: 'long',
    year: 'numeric',
  }).format(new Date(period.year, period.month, 1));
}

export function createTimestampForPeriod(period: PeriodValue) {
  const currentDate = new Date();
  const daysInMonth = new Date(period.year, period.month + 1, 0).getDate();
  const day = Math.min(currentDate.getDate(), daysInMonth);

  return new Date(
    period.year,
    period.month,
    day,
    currentDate.getHours(),
    currentDate.getMinutes(),
    currentDate.getSeconds(),
    currentDate.getMilliseconds(),
  ).toISOString();
}
