import type { ReactNode } from 'react';
import { getTranslations, type AppLanguage } from '../../../app/i18n';
import type { OperationType } from '../../../types/money';

type QuickAction = {
  label: string;
  description: string;
  icon: ReactNode;
  tone: 'primary' | 'reserve' | 'income' | 'expense';
  type: OperationType;
};

type QuickActionsProps = {
  language: AppLanguage;
  onSelectOperationType: (type: OperationType) => void;
};

function ActionIcon({ children }: { children: ReactNode }) {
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

export function QuickActions({
  language,
  onSelectOperationType,
}: QuickActionsProps) {
  const texts = getTranslations(language).quickActions;

  const quickActions: QuickAction[] = [
    {
      label: texts.income,
      description: texts.incomeDescription,
      icon: (
        <ActionIcon>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </ActionIcon>
      ),
      tone: 'income',
      type: 'income',
    },
    {
      label: texts.expense,
      description: texts.expenseDescription,
      icon: (
        <ActionIcon>
          <path d="M5 12h14" />
        </ActionIcon>
      ),
      tone: 'expense',
      type: 'expense',
    },
    {
      label: texts.toReserve,
      description: texts.toReserveDescription,
      icon: (
        <ActionIcon>
          <path d="M7 7h10v10" />
          <path d="m7 17 10-10" />
        </ActionIcon>
      ),
      tone: 'reserve',
      type: 'toReserve',
    },
    {
      label: texts.fromReserve,
      description: texts.fromReserveDescription,
      icon: (
        <ActionIcon>
          <path d="M17 17H7V7" />
          <path d="M17 7 7 17" />
        </ActionIcon>
      ),
      tone: 'primary',
      type: 'fromReserve',
    },
  ];

  return (
    <section className="section-block" aria-labelledby="quick-actions-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">{texts.eyebrow}</p>
          <h2 id="quick-actions-title">{texts.title}</h2>
        </div>
      </div>

      <div className="quick-actions">
        {quickActions.map((action) => (
          <button
            className={`quick-action quick-action--${action.tone}`}
            type="button"
            key={action.type}
            onClick={() => onSelectOperationType(action.type)}
          >
            <span className="quick-action__icon">{action.icon}</span>
            <span>
              <strong>{action.label}</strong>
              <small>{action.description}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
