import {
  expenseCategoryOrder,
  getCategoryLabel,
  incomeCategoryOrder,
  type AppLanguage,
} from '../app/i18n';
import type {
  ExpenseCategory,
  IncomeCategory,
  OperationCategory,
  OperationType,
} from '../types/money';

export type OperationCategoryOption = {
  value: OperationCategory;
  label: string;
};

const expenseCategories: ExpenseCategory[] = [...expenseCategoryOrder];
const incomeCategories: IncomeCategory[] = [...incomeCategoryOrder];

export function getCategoryOptions(
  type: OperationType,
  language: AppLanguage,
): OperationCategoryOption[] {
  if (type === 'expense') {
    return expenseCategories.map((category) => ({
      value: category,
      label: getCategoryLabel(category, language),
    }));
  }

  if (type === 'income') {
    return incomeCategories.map((category) => ({
      value: category,
      label: getCategoryLabel(category, language),
    }));
  }

  return [];
}

export function isOperationCategory(
  value: unknown,
): value is OperationCategory {
  return (
    typeof value === 'string' &&
    [...expenseCategories, ...incomeCategories].includes(
      value as OperationCategory,
    )
  );
}
