export type OperationType = 'income' | 'expense' | 'toReserve' | 'fromReserve';

export type ExpenseCategory = 'food' | 'transport' | 'housing' | 'otherExpense';

export type IncomeCategory = 'salary' | 'sideJob' | 'otherIncome';

export type OperationCategory = ExpenseCategory | IncomeCategory;

export type MoneyOperation = {
  id: string;
  type: OperationType;
  title: string;
  amount: number;
  createdAt: string;
  category?: OperationCategory;
};

export type NewMoneyOperation = {
  type: OperationType;
  title: string;
  amount: number;
  category?: OperationCategory;
};

export type MoneySummary = {
  availableBalance: number;
  reserveBalance: number;
  incomeTotal: number;
  expenseTotal: number;
};
