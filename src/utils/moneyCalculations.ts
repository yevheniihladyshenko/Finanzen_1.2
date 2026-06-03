import type { MoneyOperation, MoneySummary } from '../types/money';

export function calculateMoneySummary(
  operations: MoneyOperation[],
): MoneySummary {
  return operations.reduce<MoneySummary>(
    (summary, operation) => {
      if (operation.type === 'income') {
        return {
          ...summary,
          availableBalance: summary.availableBalance + operation.amount,
          incomeTotal: summary.incomeTotal + operation.amount,
        };
      }

      if (operation.type === 'expense') {
        return {
          ...summary,
          availableBalance: summary.availableBalance - operation.amount,
          expenseTotal: summary.expenseTotal + operation.amount,
        };
      }

      if (operation.type === 'toReserve') {
        return {
          ...summary,
          availableBalance: summary.availableBalance - operation.amount,
          reserveBalance: summary.reserveBalance + operation.amount,
        };
      }

      return {
        ...summary,
        availableBalance: summary.availableBalance + operation.amount,
        reserveBalance: summary.reserveBalance - operation.amount,
      };
    },
    {
      availableBalance: 0,
      reserveBalance: 0,
      incomeTotal: 0,
      expenseTotal: 0,
    },
  );
}
