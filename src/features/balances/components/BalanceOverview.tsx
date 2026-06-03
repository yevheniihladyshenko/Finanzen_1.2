import {
  formatMoney,
  getTranslations,
  type AppCurrency,
  type AppLanguage,
} from '../../../app/i18n';
import type { MoneySummary } from '../../../types/money';

type BalanceOverviewProps = {
  currency: AppCurrency;
  language: AppLanguage;
  summary: MoneySummary;
};

export function BalanceOverview({
  currency,
  language,
  summary,
}: BalanceOverviewProps) {
  const totalBalance = summary.availableBalance + summary.reserveBalance;
  const texts = getTranslations(language).balance;

  return (
    <section className="section-block" aria-labelledby="balances-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">{texts.eyebrow}</p>
          <h2 id="balances-title">{texts.title}</h2>
        </div>
      </div>

      <div className="balance-hero">
        <article className="balance-hero__card">
          <div className="balance-hero__topline">
            <span className="balance-hero__eyebrow">{texts.total}</span>
            <span className="balance-hero__trend">{texts.currentState}</span>
          </div>

          <strong className="balance-hero__amount">
            {formatMoney(totalBalance, language, currency)}
          </strong>

          <p className="balance-hero__caption">{texts.caption}</p>

          <div className="balance-hero__stats">
            <article className="balance-stat-card balance-stat-card--available">
              <span className="balance-stat-card__label">{texts.available}</span>
              <strong className="balance-stat-card__value">
                {formatMoney(summary.availableBalance, language, currency)}
              </strong>
              <span className="balance-stat-card__meta">{texts.mainBalance}</span>
            </article>

            <article className="balance-stat-card balance-stat-card--reserve">
              <span className="balance-stat-card__label">{texts.reserve}</span>
              <strong className="balance-stat-card__value">
                {formatMoney(summary.reserveBalance, language, currency)}
              </strong>
              <span className="balance-stat-card__meta">{texts.savedMoney}</span>
            </article>
          </div>
        </article>

        <div className="summary-grid summary-grid--compact">
          <article className="summary-card summary-card--income">
            <p className="summary-card__title">{texts.income}</p>
            <strong className="summary-card__value">
              {formatMoney(summary.incomeTotal, language, currency)}
            </strong>
            <span className="summary-card__helper">{texts.totalIncome}</span>
          </article>

          <article className="summary-card summary-card--expense">
            <p className="summary-card__title">{texts.expense}</p>
            <strong className="summary-card__value">
              {formatMoney(summary.expenseTotal, language, currency)}
            </strong>
            <span className="summary-card__helper">{texts.totalExpense}</span>
          </article>
        </div>
      </div>
    </section>
  );
}
