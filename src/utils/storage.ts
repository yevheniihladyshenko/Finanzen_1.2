import { initialOperations } from '../data/initialOperations';
import { isOperationCategory } from '../data/operationCategories';
import type { MoneyOperation, OperationType } from '../types/money';
import { getBrowserStorage } from './browserStorage';

const OPERATIONS_STORAGE_KEY = 'money-dashboard-operations';

const operationTypes: OperationType[] = [
  'income',
  'expense',
  'toReserve',
  'fromReserve',
];

const normalizedTitlesByType: Record<OperationType, string> = {
  income: 'Дохід',
  expense: 'Витрата',
  toReserve: 'В резерв',
  fromReserve: 'З резерву',
};

function isOperationType(value: unknown): value is OperationType {
  return (
    typeof value === 'string' && operationTypes.includes(value as OperationType)
  );
}

function isMoneyOperation(value: unknown): value is MoneyOperation {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const operation = value as Partial<MoneyOperation>;
  const createdAt = new Date(operation.createdAt ?? '');

  const hasValidBaseFields =
    typeof operation.id === 'string' &&
    typeof operation.amount === 'number' &&
    Number.isFinite(operation.amount) &&
    isOperationType(operation.type) &&
    typeof operation.title === 'string' &&
    typeof operation.createdAt === 'string' &&
    !Number.isNaN(createdAt.getTime());

  if (!hasValidBaseFields) {
    return false;
  }

  if (operation.category === undefined) {
    return true;
  }

  return isOperationCategory(operation.category);
}

function isMoneyOperationArray(value: unknown): value is MoneyOperation[] {
  return Array.isArray(value) && value.every(isMoneyOperation);
}

function hasBrokenEncoding(value: string) {
  return /Р.|С.|вЂ|Г./.test(value);
}

function normalizeOperation(operation: MoneyOperation): MoneyOperation {
  if (!hasBrokenEncoding(operation.title)) {
    return operation;
  }

  return {
    ...operation,
    title: normalizedTitlesByType[operation.type],
  };
}

export function loadOperations(): MoneyOperation[] {
  try {
    const storage = getBrowserStorage();

    if (!storage) {
      return initialOperations;
    }

    const savedOperations = storage.getItem(OPERATIONS_STORAGE_KEY);

    if (!savedOperations) {
      return initialOperations;
    }

    const parsedOperations: unknown = JSON.parse(savedOperations);

    if (!isMoneyOperationArray(parsedOperations)) {
      return initialOperations;
    }

    return parsedOperations.map(normalizeOperation);
  } catch {
    return initialOperations;
  }
}

export function saveOperations(operations: MoneyOperation[]): void {
  try {
    const storage = getBrowserStorage();

    if (!storage) {
      return;
    }

    storage.setItem(OPERATIONS_STORAGE_KEY, JSON.stringify(operations));
  } catch {
    // Якщо браузер заборонив запис або localStorage переповнений,
    // застосунок усе одно має продовжити працювати.
  }
}
