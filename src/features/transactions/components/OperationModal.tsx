import type { FormEvent, ReactNode } from 'react';
import {
  getOperationTitle,
  getTranslations,
  type AppLanguage,
} from '../../../app/i18n';
import { getCategoryOptions } from '../../../data/operationCategories';
import type { OperationCategory, OperationType } from '../../../types/money';
import './OperationModal.css';

type OperationSubmitData = {
  amount: number;
  category?: OperationCategory;
};

type OperationModalProps = {
  language: AppLanguage;
  operationType: OperationType | null;
  errorMessage: string;
  onClose: () => void;
  onSubmit: (data: OperationSubmitData) => void;
};

function CloseIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function OperationModal({
  language,
  operationType,
  errorMessage,
  onClose,
  onSubmit,
}: OperationModalProps) {
  if (!operationType) {
    return null;
  }

  const texts = getTranslations(language).modal;
  const categoryOptions = getCategoryOptions(operationType, language);
  const shouldShowCategory = categoryOptions.length > 0;
  const title = getOperationTitle(operationType, language);

  const operationDescriptions: Record<OperationType, string> = {
    income: texts.incomeDescription,
    expense: texts.expenseDescription,
    toReserve: texts.toReserveDescription,
    fromReserve: texts.fromReserveDescription,
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const rawAmount = String(formData.get('amount') ?? '').replace(',', '.');
    const amount = Number(rawAmount);
    const rawCategory = String(formData.get('category') ?? '');

    onSubmit({
      amount,
      category: rawCategory ? (rawCategory as OperationCategory) : undefined,
    });
  }

  return (
    <div className="modal-backdrop">
      <div
        className="operation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="operation-modal-title"
      >
        <div className="operation-modal__header">
          <div>
            <p className="section-kicker">{texts.eyebrow}</p>
            <h2 id="operation-modal-title">{title}</h2>
          </div>

          <button
            className="modal-close-button"
            type="button"
            aria-label={texts.cancel}
            onClick={onClose}
          >
            <CloseIcon>
              <path d="m6 6 12 12" />
              <path d="M18 6 6 18" />
            </CloseIcon>
          </button>
        </div>

        <p className="operation-modal__description">
          {operationDescriptions[operationType]}
        </p>

        <form className="operation-form" onSubmit={handleSubmit}>
          <label className="operation-form__label" htmlFor="operation-amount">
            {texts.amount}
          </label>

          <input
            id="operation-amount"
            className="operation-form__input"
            name="amount"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            autoFocus
            required
          />

          {shouldShowCategory ? (
            <>
              <div className="operation-form__label-row">
                <label
                  className="operation-form__label"
                  htmlFor="operation-category"
                >
                  {texts.category}
                </label>

                <span>{texts.optional}</span>
              </div>

              <select
                id="operation-category"
                className="operation-form__input operation-form__select"
                name="category"
                defaultValue=""
              >
                <option value="">{texts.noCategory}</option>

                {categoryOptions.map((category) => (
                  <option value={category.value} key={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </>
          ) : null}

          {errorMessage ? (
            <p className="operation-form__error">{errorMessage}</p>
          ) : null}

          <div className="operation-form__actions">
            <button className="secondary-button" type="button" onClick={onClose}>
              {texts.cancel}
            </button>

            <button className="primary-button" type="submit">
              {texts.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
