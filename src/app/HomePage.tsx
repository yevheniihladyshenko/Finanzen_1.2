import { useEffect, useMemo, useState } from 'react';
import {
  formatMoney,
  getCurrencyLabel,
  getLanguageLabel,
  getOperationTitle,
  getTranslations,
  type AppCurrency,
  type AppLanguage,
} from './i18n';
import {
  createTimestampForPeriod,
  formatPeriodLabel,
  formatPeriodStorageValue,
  isSamePeriod,
  loadSelectedPeriod,
  shiftPeriod,
  type PeriodValue,
} from './utils/period';
import { AppPeriodSwitcher } from './components/AppPeriodSwitcher';
import { ExpenseByCategory } from '../features/analytics/components/ExpenseByCategory';
import { BalanceOverview } from '../features/balances/components/BalanceOverview';
import { OperationModal } from '../features/transactions/components/OperationModal';
import { MonthlyActivityCalendar } from '../features/transactions/components/MonthlyActivityCalendar';
import { QuickActions } from '../features/transactions/components/QuickActions';
import {
  RecentTransactions,
  type OperationFilter,
} from '../features/transactions/components/RecentTransactions';
import type {
  MoneyOperation,
  OperationCategory,
  OperationType,
} from '../types/money';
import { exportOperationsToJson } from '../utils/exportOperations';
import { calculateMoneySummary } from '../utils/moneyCalculations';
import { loadOperations, saveOperations } from '../utils/storage';
import { readStorageValue, writeStorageValue } from '../utils/browserStorage';
import { AppHeader } from './components/AppHeader';
import {
  BottomNavigation,
  type AppSection,
} from './components/BottomNavigation';

type OperationSubmitData = {
  amount: number;
  category?: OperationCategory;
};

type AppTheme = 'light' | 'dark';
type OperationErrorKey =
  | ''
  | 'amountRequired'
  | 'notEnoughAvailableForExpense'
  | 'notEnoughAvailableForReserve'
  | 'notEnoughReserve';
type ExportState = '' | 'success' | 'unavailable';

const analyticsSectionMetaByLanguage: Record<
  AppLanguage,
  {
    eyebrow: string;
    title: string;
    description: string;
    navLabel: string;
  }
> = {
  uk: {
    eyebrow: 'Аналітика',
    title: 'Календар та огляд',
    description:
      'Окремий простір для календаря, витрат, активності та робочих годин.',
    navLabel: 'Аналітика',
  },
  en: {
    eyebrow: 'Analytics',
    title: 'Calendar and insights',
    description:
      'A dedicated space for the calendar, expenses, activity, and worked hours.',
    navLabel: 'Analytics',
  },
  de: {
    eyebrow: 'Analyse',
    title: 'Kalender und Einblicke',
    description:
      'Ein eigener Bereich für Kalender, Ausgaben, Aktivität und Arbeitsstunden.',
    navLabel: 'Analyse',
  },
};

const THEME_STORAGE_KEY = 'finanzen-theme';
const LANGUAGE_STORAGE_KEY = 'finanzen-language';
const CURRENCY_STORAGE_KEY = 'finanzen-currency';
const PERIOD_STORAGE_KEY = 'finanzen-period';

function createOperationId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadTheme(): AppTheme {
  const savedTheme = readStorageValue(THEME_STORAGE_KEY);

  if (savedTheme === 'dark') {
    return 'dark';
  }

  return 'light';
}

function loadLanguage(): AppLanguage {
  const savedLanguage = readStorageValue(LANGUAGE_STORAGE_KEY);

  if (savedLanguage === 'en' || savedLanguage === 'de') {
    return savedLanguage;
  }

  return 'uk';
}

function loadCurrency(): AppCurrency {
  const savedCurrency = readStorageValue(CURRENCY_STORAGE_KEY);

  if (savedCurrency === 'EUR' || savedCurrency === 'USD') {
    return savedCurrency;
  }

  return 'UAH';
}

export function HomePage() {
  const [operations, setOperations] = useState<MoneyOperation[]>(() =>
    loadOperations(),
  );
  const [theme, setTheme] = useState<AppTheme>(() => loadTheme());
  const [language, setLanguage] = useState<AppLanguage>(() => loadLanguage());
  const [currency, setCurrency] = useState<AppCurrency>(() => loadCurrency());
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodValue>(() =>
    loadSelectedPeriod(PERIOD_STORAGE_KEY),
  );
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [activeOperationFilter, setActiveOperationFilter] =
    useState<OperationFilter>('all');
  const [selectedOperationType, setSelectedOperationType] =
    useState<OperationType | null>(null);
  const [operationErrorKey, setOperationErrorKey] =
    useState<OperationErrorKey>('');
  const [exportState, setExportState] = useState<ExportState>('');

  const texts = getTranslations(language);
  const analyticsSectionMeta = analyticsSectionMetaByLanguage[language];
  const activeSectionMeta =
    activeSection === 'analytics'
      ? analyticsSectionMeta
      : texts.sections[activeSection];
  const languageOptions: AppLanguage[] = ['uk', 'en', 'de'];
  const currencyOptions: AppCurrency[] = ['UAH', 'EUR', 'USD'];

  useEffect(() => {
    saveOperations(operations);
  }, [operations]);

  useEffect(() => {
    writeStorageValue(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        'content',
        theme === 'dark' ? '#12100d' : '#f3efe7',
      );
    }
  }, [theme]);

  useEffect(() => {
    writeStorageValue(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    writeStorageValue(CURRENCY_STORAGE_KEY, currency);
  }, [currency]);

  useEffect(() => {
    writeStorageValue(
      PERIOD_STORAGE_KEY,
      formatPeriodStorageValue(selectedPeriod),
    );
  }, [selectedPeriod]);

  const periodOperations = useMemo(() => {
    return operations.filter((operation) =>
      isSamePeriod(operation.createdAt, selectedPeriod),
    );
  }, [operations, selectedPeriod]);

  const summary = useMemo(() => {
    return calculateMoneySummary(periodOperations);
  }, [periodOperations]);

  const reserveOperations = useMemo(() => {
    return periodOperations.filter(
      (operation) =>
        operation.type === 'toReserve' || operation.type === 'fromReserve',
    );
  }, [periodOperations]);

  const periodLabel = formatPeriodLabel(selectedPeriod, language);

  function handleSelectOperationType(type: OperationType) {
    setOperationErrorKey('');
    setSelectedOperationType(type);
  }

  function handleCloseModal() {
    setOperationErrorKey('');
    setSelectedOperationType(null);
  }

  function validateOperation(
    type: OperationType,
    amount: number,
  ): OperationErrorKey {
    if (!Number.isFinite(amount) || amount <= 0) {
      return 'amountRequired';
    }

    if (type === 'expense' && amount > summary.availableBalance) {
      return 'notEnoughAvailableForExpense';
    }

    if (type === 'toReserve' && amount > summary.availableBalance) {
      return 'notEnoughAvailableForReserve';
    }

    if (type === 'fromReserve' && amount > summary.reserveBalance) {
      return 'notEnoughReserve';
    }

    return '';
  }

  function handleSubmitOperation(data: OperationSubmitData) {
    if (!selectedOperationType) {
      return;
    }

    const validationError = validateOperation(
      selectedOperationType,
      data.amount,
    );

    if (validationError) {
      setOperationErrorKey(validationError);
      return;
    }

    const newOperation: MoneyOperation = {
      id: createOperationId(),
      type: selectedOperationType,
      title: getOperationTitle(selectedOperationType, language),
      amount: data.amount,
      category: data.category,
      createdAt: createTimestampForPeriod(selectedPeriod),
    };

    setOperations((currentOperations) => [newOperation, ...currentOperations]);
    handleCloseModal();
  }

  function handleExportOperations() {
    const wasExported = exportOperationsToJson(operations);
    setExportState(wasExported ? 'success' : 'unavailable');
  }

  function renderHomeSection() {
    return (
      <>
        <BalanceOverview
          currency={currency}
          language={language}
          summary={summary}
        />

        <QuickActions
          language={language}
          onSelectOperationType={handleSelectOperationType}
        />

        <ExpenseByCategory
          currency={currency}
          language={language}
          operations={periodOperations}
        />

        <section className="section-block" aria-labelledby="backup-title">
          <div className="section-heading section-heading--inline">
            <div>
              <p className="section-kicker">{texts.backup.eyebrow}</p>
              <h2 id="backup-title">{texts.backup.title}</h2>
            </div>

            <button
              className="text-button"
              type="button"
              onClick={handleExportOperations}
            >
              {texts.backup.exportButton}
            </button>
          </div>

          {exportState ? (
            <p className="empty-state">
              {exportState === 'success'
                ? texts.backup.success
                : texts.backup.unavailable}
            </p>
          ) : null}
        </section>
      </>
    );
  }

  function renderOperationsSection() {
    return (
      <RecentTransactions
        currency={currency}
        language={language}
        operations={periodOperations}
        activeFilter={activeOperationFilter}
        onChangeFilter={setActiveOperationFilter}
      />
    );
  }

  function renderAnalyticsSection() {
    return (
      <>
        <MonthlyActivityCalendar
          currency={currency}
          language={language}
          operations={periodOperations}
          period={selectedPeriod}
        />

        <ExpenseByCategory
          currency={currency}
          language={language}
          operations={periodOperations}
        />
      </>
    );
  }

  function renderReserveSection() {
    return (
      <>
        <section className="section-block">
          <div className="section-heading">
            <div>
              <p className="section-kicker">{texts.reserveSection.eyebrow}</p>
              <h2>{texts.reserveSection.title}</h2>
            </div>
          </div>

          <div className="reserve-summary">
            <div className="reserve-summary__item">
              <span>{texts.reserveSection.currentReserve}</span>
              <strong>
                {formatMoney(summary.reserveBalance, language, currency)}
              </strong>
            </div>

            <div className="reserve-summary__item">
              <span>{texts.reserveSection.reserveOperations}</span>
              <strong>{reserveOperations.length}</strong>
            </div>
          </div>
        </section>

        <RecentTransactions
          currency={currency}
          language={language}
          operations={reserveOperations}
          activeFilter="all"
          onChangeFilter={() => {}}
        />
      </>
    );
  }

  function renderSettingsSection() {
    const currentLanguageLabel = getLanguageLabel(language, language);
    const currentCurrencyLabel = getCurrencyLabel(language, currency);

    return (
      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="section-kicker">{texts.settings.eyebrow}</p>
            <h2>{texts.settings.title}</h2>
          </div>
        </div>

        <div className="settings-panel">
          <div className="settings-row">
            <div>
              <strong>{texts.settings.themeLabel}</strong>
              <span>
                {theme === 'light'
                  ? texts.settings.lightThemeDescription
                  : texts.settings.darkThemeDescription}
              </span>
            </div>

            <button
              className="text-button"
              type="button"
              onClick={() =>
                setTheme((currentTheme) =>
                  currentTheme === 'light' ? 'dark' : 'light',
                )
              }
            >
              {theme === 'light'
                ? texts.settings.enableDark
                : texts.settings.enableLight}
            </button>
          </div>

          <div className="settings-row settings-row--stacked">
            <div>
              <strong>{texts.settings.languageLabel}</strong>
              <span>
                {texts.settings.languageDescription}: {currentLanguageLabel}
              </span>
            </div>

            <div
              className="segmented-control"
              role="group"
              aria-label={texts.settings.languageLabel}
            >
              {languageOptions.map((option) => (
                <button
                  key={option}
                  className={
                    option === language
                      ? 'segmented-control__button segmented-control__button--active'
                      : 'segmented-control__button'
                  }
                  type="button"
                  onClick={() => setLanguage(option)}
                >
                  {getLanguageLabel(language, option)}
                </button>
              ))}
            </div>
          </div>

          <div className="settings-row settings-row--stacked">
            <div>
              <strong>{texts.settings.currencyLabel}</strong>
              <span>
                {texts.settings.currencyDescription}: {currentCurrencyLabel}
              </span>
            </div>

            <div
              className="segmented-control"
              role="group"
              aria-label={texts.settings.currencyLabel}
            >
              {currencyOptions.map((option) => (
                <button
                  key={option}
                  className={
                    option === currency
                      ? 'segmented-control__button segmented-control__button--active'
                      : 'segmented-control__button'
                  }
                  type="button"
                  onClick={() => setCurrency(option)}
                >
                  {option === 'UAH' ? '₴' : option === 'EUR' ? '€' : '$'}{' '}
                  {getCurrencyLabel(language, option)}
                </button>
              ))}
            </div>
          </div>

          <div className="settings-note">{texts.settings.languageNote}</div>
          <div className="settings-note">{texts.settings.currencyNote}</div>
        </div>
      </section>
    );
  }

  function renderActiveSection() {
    if (activeSection === 'operations') {
      return renderOperationsSection();
    }

    if (activeSection === 'analytics') {
      return renderAnalyticsSection();
    }

    if (activeSection === 'reserve') {
      return renderReserveSection();
    }

    if (activeSection === 'settings') {
      return renderSettingsSection();
    }

    return renderHomeSection();
  }

  return (
    <div className={`mobile-app mobile-app--${theme}`}>
      <div className="mobile-app__content">
        <div
          className="mobile-app__ambient mobile-app__ambient--one"
          aria-hidden="true"
        />
        <div
          className="mobile-app__ambient mobile-app__ambient--two"
          aria-hidden="true"
        />

        <div className="mobile-app__frame">
          <AppHeader
            eyebrow={activeSectionMeta.eyebrow}
            title={activeSectionMeta.title}
            description={activeSectionMeta.description}
            profileLabel={texts.app.profileLabel}
          />

          {activeSection !== 'settings' && activeSection !== 'operations' ? (
            <AppPeriodSwitcher
              currentLabel={periodLabel}
              nextLabel={texts.app.nextMonth}
              previousLabel={texts.app.previousMonth}
              title={texts.app.periodTitle}
              onNext={() =>
                setSelectedPeriod((current) => shiftPeriod(current, 1))
              }
              onPrevious={() =>
                setSelectedPeriod((current) => shiftPeriod(current, -1))
              }
            />
          ) : null}

          <main className="dashboard">{renderActiveSection()}</main>
        </div>
      </div>

      <BottomNavigation
        activeSection={activeSection}
        ariaLabel={texts.nav.ariaLabel}
        labels={{
          home: texts.nav.home,
          operations: texts.nav.operations,
          analytics: analyticsSectionMeta.navLabel,
          reserve: texts.nav.reserve,
          settings: texts.nav.settings,
        }}
        onSelectSection={setActiveSection}
      />

      <OperationModal
        language={language}
        operationType={selectedOperationType}
        errorMessage={
          operationErrorKey ? texts.validation[operationErrorKey] : ''
        }
        onClose={handleCloseModal}
        onSubmit={handleSubmitOperation}
      />
    </div>
  );
}
