import type { MoneyOperation } from '../types/money';

export const initialOperations: MoneyOperation[] = [
  {
    id: '1',
    type: 'income',
    title: 'Стартовий дохід',
    amount: 15000,
    category: 'salary',
    createdAt: '2026-04-18T09:00:00.000Z',
  },
  {
    id: '2',
    type: 'expense',
    title: 'Продукти',
    amount: 2450,
    category: 'food',
    createdAt: '2026-04-18T10:00:00.000Z',
  },
  {
    id: '3',
    type: 'toReserve',
    title: 'Переказ у резерв',
    amount: 3000,
    createdAt: '2026-04-18T11:00:00.000Z',
  },
  {
    id: '4',
    type: 'fromReserve',
    title: 'Повернення з резерву',
    amount: 500,
    createdAt: '2026-04-18T12:00:00.000Z',
  },
];
