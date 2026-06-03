import type {
  WorkCategory,
  WorkLogEntry,
  WorkRates,
} from '../types/worklog';
import { getBrowserStorage } from './browserStorage';

const WORKLOG_STORAGE_KEY = 'finanzen-worklogs';
const WORK_RATES_STORAGE_KEY = 'finanzen-work-rates';

const workCategories: WorkCategory[] = ['mainJob', 'sideJob'];

const fallbackRates: WorkRates = {
  mainJob: 0,
  sideJob: 0,
};

function isWorkCategory(value: unknown): value is WorkCategory {
  return (
    typeof value === 'string' && workCategories.includes(value as WorkCategory)
  );
}

function isWorkLogEntry(value: unknown): value is WorkLogEntry {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const entry = value as Partial<WorkLogEntry>;
  const createdAt = new Date(entry.createdAt ?? '');
  const dateKeyParts = String(entry.dateKey ?? '').split('-').map(Number);
  const dateKeyDate = new Date(
    dateKeyParts[0] ?? 0,
    (dateKeyParts[1] ?? 1) - 1,
    dateKeyParts[2] ?? 1,
  );

  return (
    typeof entry.id === 'string' &&
    typeof entry.dateKey === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(entry.dateKey) &&
    !Number.isNaN(createdAt.getTime()) &&
    !Number.isNaN(dateKeyDate.getTime()) &&
    isWorkCategory(entry.category) &&
    typeof entry.hours === 'number' &&
    Number.isFinite(entry.hours) &&
    entry.hours > 0 &&
    typeof entry.createdAt === 'string'
  );
}

function isWorkLogEntryArray(value: unknown): value is WorkLogEntry[] {
  return Array.isArray(value) && value.every(isWorkLogEntry);
}

function isWorkRates(value: unknown): value is WorkRates {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const rates = value as Partial<WorkRates>;

  return (
    typeof rates.mainJob === 'number' &&
    Number.isFinite(rates.mainJob) &&
    rates.mainJob >= 0 &&
    typeof rates.sideJob === 'number' &&
    Number.isFinite(rates.sideJob) &&
    rates.sideJob >= 0
  );
}

export function loadWorkLogs(): WorkLogEntry[] {
  try {
    const storage = getBrowserStorage();

    if (!storage) {
      return [];
    }

    const savedWorkLogs = storage.getItem(WORKLOG_STORAGE_KEY);

    if (!savedWorkLogs) {
      return [];
    }

    const parsedWorkLogs: unknown = JSON.parse(savedWorkLogs);

    if (!isWorkLogEntryArray(parsedWorkLogs)) {
      return [];
    }

    return parsedWorkLogs;
  } catch {
    return [];
  }
}

export function saveWorkLogs(workLogs: WorkLogEntry[]): void {
  try {
    const storage = getBrowserStorage();

    if (!storage) {
      return;
    }

    storage.setItem(WORKLOG_STORAGE_KEY, JSON.stringify(workLogs));
  } catch {
    // Якщо localStorage недоступний, застосунок має продовжити працювати.
  }
}

export function loadWorkRates(): WorkRates {
  try {
    const storage = getBrowserStorage();

    if (!storage) {
      return fallbackRates;
    }

    const savedRates = storage.getItem(WORK_RATES_STORAGE_KEY);

    if (!savedRates) {
      return fallbackRates;
    }

    const parsedRates: unknown = JSON.parse(savedRates);

    if (!isWorkRates(parsedRates)) {
      return fallbackRates;
    }

    return parsedRates;
  } catch {
    return fallbackRates;
  }
}

export function saveWorkRates(workRates: WorkRates): void {
  try {
    const storage = getBrowserStorage();

    if (!storage) {
      return;
    }

    storage.setItem(WORK_RATES_STORAGE_KEY, JSON.stringify(workRates));
  } catch {
    // Якщо localStorage недоступний, застосунок має продовжити працювати.
  }
}
