import {
  formatMoney,
  getCategoryLabel,
  getTranslations,
  type AppCurrency,
  type AppLanguage,
} from '../../../app/i18n';
import type { MoneyOperation, OperationCategory } from '../../../types/money';

type ExpenseByCategoryProps = {
  currency: AppCurrency;
  language: AppLanguage;
  operations: MoneyOperation[];
};

type ExpenseCategoryTotal = {
  label: string;
  amount: number;
};

function calculateExpenseByCategory(
  operations: MoneyOperation[],
  language: AppLanguage,
  uncategorizedLabel: string,
): ExpenseCategoryTotal[] {
  const totals = new Map<string, number>();

  operations.forEach((operation) => {
    if (operation.type !== 'expense') {
      return;
    }

    const label = operation.category
      ? getCategoryLabel(operation.category as OperationCategory, language)
      : uncategorizedLabel;

    totals.set(label, (totals.get(label) ?? 0) + operation.amount);
  });

  return Array.from(totals.entries())
    .map(([label, amount]) => ({ label, amount }))
    .sort((first, second) => second.amount - first.amount);
}

export function ExpenseByCategory({
  currency,
  language,
  operations,
}: ExpenseByCategoryProps) {
  const texts = getTranslations(language).analytics;
  const categoryTotals = calculateExpenseByCategory(
    operations,
    language,
    texts.uncategorized,
  );
  const totalExpense = categoryTotals.reduce(
    (total, category) => total + category.amount,
    0,
  );

  return (
    <section className="section-block" aria-labelledby="expense-analytics-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">{texts.eyebrow}</p>
          <h2 id="expense-analytics-title">{texts.title}</h2>
        </div>
      </div>

      {categoryTotals.length > 0 ? (
        <div className="category-analytics-list">
          {categoryTotals.map((category) => {
            const percent =
              totalExpense > 0
                ? Math.round((category.amount / totalExpense) * 100)
                : 0;

            return (
              <div className="category-analytics-item" key={category.label}>
                <div>
                  <strong>{category.label}</strong>
                  <span>
                    {percent}% {texts.percentOfExpenses}
                  </span>
                </div>

                <strong>{formatMoney(category.amount, language, currency)}</strong>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="empty-state">{texts.empty}</p>
      )}
    </section>
  );
}
