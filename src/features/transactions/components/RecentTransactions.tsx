import {
  formatMoney,
  getCategoryLabel,
  getLocale,
  getOperationShortLabel,
  getTranslations,
  type AppCurrency,
  type AppLanguage,
} from '../../../app/i18n';
import type {
  MoneyOperation,
  OperationCategory,
  OperationType,
} from '../../../types/money';

export type OperationFilter = 'all' | 'income' | 'expense';

type RecentTransactionsProps = {
  currency: AppCurrency;
  language: AppLanguage;
  operations: MoneyOperation[];
  activeFilter: OperationFilter;
  onChangeFilter: (filter: OperationFilter) => void;
};

const operationSigns: Record<OperationType, string> = {
  income: '+',
  expense: '-',
  toReserve: '-',
  fromReserve: '+',
};

const filters: OperationFilter[] = ['all', 'income', 'expense'];

function formatSignedAmount(
  amount: number,
  type: OperationType,
  language: AppLanguage,
  currency: AppCurrency,
) {
  return `${operationSigns[type]}${formatMoney(amount, language, currency)}`;
}

function formatDate(date: string, language: AppLanguage) {
  return new Intl.DateTimeFormat(getLocale(language), {
    day: '2-digit',
    month: 'short',
  }).format(new Date(date));
}

function getOperationTone(type: OperationType) {
  if (type === 'toReserve') {
    return 'to-reserve';
  }

  if (type === 'fromReserve') {
    return 'from-reserve';
  }

  return type;
}

function getFilteredOperations(
  operations: MoneyOperation[],
  activeFilter: OperationFilter,
) {
  if (activeFilter === 'all') {
    return operations;
  }

  return operations.filter((operation) => operation.type === activeFilter);
}

export function RecentTransactions({
  currency,
  language,
  operations,
  activeFilter,
  onChangeFilter,
}: RecentTransactionsProps) {
  const texts = getTranslations(language).transactions;
  const filteredOperations = getFilteredOperations(operations, activeFilter);
  const recentOperations = filteredOperations.slice(0, 8);

  const filterLabels: Record<OperationFilter, string> = {
    all: texts.all,
    income: texts.income,
    expense: texts.expense,
  };

  return (
    <section className="section-block" aria-labelledby="recent-transactions-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">{texts.eyebrow}</p>
          <h2 id="recent-transactions-title">{texts.title}</h2>
        </div>
      </div>

      <div className="transaction-filters" aria-label={texts.filtersAriaLabel}>
        {filters.map((filter) => (
          <button
            className={
              filter === activeFilter
                ? 'transaction-filter transaction-filter--active'
                : 'transaction-filter'
            }
            type="button"
            key={filter}
            onClick={() => onChangeFilter(filter)}
          >
            {filterLabels[filter]}
          </button>
        ))}
      </div>

      <div className="transaction-list">
        {recentOperations.length > 0 ? (
          recentOperations.map((operation) => {
            const tone = getOperationTone(operation.type);
            const categoryText = operation.category
              ? getCategoryLabel(
                  operation.category as OperationCategory,
                  language,
                )
              : null;
            const details = [
              getOperationShortLabel(operation.type, language),
              categoryText,
              formatDate(operation.createdAt, language),
            ].filter(Boolean);

            return (
              <article className="transaction-item" key={operation.id}>
                <div className={`transaction-icon transaction-icon--${tone}`}>
                  {operationSigns[operation.type]}
                </div>

                <div className="transaction-main">
                  <strong>{getOperationShortLabel(operation.type, language)}</strong>
                  <span>{details.join(' · ')}</span>
                </div>

                <strong className={`transaction-amount transaction-amount--${tone}`}>
                  {formatSignedAmount(
                    operation.amount,
                    operation.type,
                    language,
                    currency,
                  )}
                </strong>
              </article>
            );
          })
        ) : (
          <p className="empty-state">{texts.empty}</p>
        )}
      </div>
    </section>
  );
}
