import { useEffect, useMemo, useState } from 'react';
import {
  formatMoney,
  getCategoryLabel,
  getLocale,
  getOperationShortLabel,
  type AppCurrency,
  type AppLanguage,
} from '../../../app/i18n';
import type {
  MoneyOperation,
  OperationCategory,
  OperationType,
} from '../../../types/money';
import type {
  WorkCategory,
  WorkLogEntry,
  WorkRates,
} from '../../../types/worklog';
import {
  loadWorkLogs,
  loadWorkRates,
  saveWorkLogs,
  saveWorkRates,
} from '../../../utils/worklogStorage';

type MonthlyActivityCalendarProps = {
  currency: AppCurrency;
  language: AppLanguage;
  operations: MoneyOperation[];
  period: {
    year: number;
    month: number;
  };
};

type DayCell = {
  key: string;
  dayNumber: number | null;
  isCurrentMonth: boolean;
  isToday: boolean;
  operations: MoneyOperation[];
  incomeTotal: number;
  expenseTotal: number;
  workHours: number;
  hasMainJob: boolean;
  hasSideJob: boolean;
};

type CalendarCopy = {
  title: string;
  description: string;
  detailsTitle: string;
  emptyDay: string;
  operationsShort: string;
  countLabel: string;
  workTitle: string;
  workDescription: string;
  hoursShort: string;
  hoursLabel: string;
  saveHours: string;
  hoursPlaceholder: string;
  rateTitle: string;
  rateDescription: string;
  mainJob: string;
  sideJob: string;
  totalHours: string;
  projectedPay: string;
  dailyHours: string;
  dailyEarnings: string;
  workEmpty: string;
  invalidHours: string;
  invalidRate: string;
  entryDate: string;
  editHours: string;
  deleteHours: string;
  updateHours: string;
  cancelEdit: string;
};

const operationSigns: Record<OperationType, string> = {
  income: '+',
  expense: '-',
  toReserve: '-',
  fromReserve: '+',
};

const workCategories: WorkCategory[] = ['mainJob', 'sideJob'];

const calendarCopy: Record<AppLanguage, CalendarCopy> = {
  uk: {
    title: 'Календар місяця',
    description:
      'Натисніть на день, щоб побачити фінансові записи та додати робочі години.',
    detailsTitle: 'Деталі дня',
    emptyDay: 'На цей день ще немає грошових операцій.',
    operationsShort: 'оп.',
    countLabel: 'Операцій',
    workTitle: 'Робочі години',
    workDescription:
      'Вкажіть категорію, години та ставку за годину. Підсумок за місяць рахується автоматично.',
    hoursShort: 'год',
    hoursLabel: 'Години',
    saveHours: 'Додати години',
    hoursPlaceholder: 'Наприклад 8',
    rateTitle: 'Ставка за годину',
    rateDescription: 'Окремо для основної роботи та підробітку.',
    mainJob: 'Робота',
    sideJob: 'Підробіток',
    totalHours: 'Всього годин',
    projectedPay: 'Очікуваний дохід',
    dailyHours: 'За день',
    dailyEarnings: 'За день у грошах',
    workEmpty: 'Для цього дня ще немає записаних робочих годин.',
    invalidHours: 'Введіть кількість годин більше нуля.',
    invalidRate: 'Ставка не може бути меншою за нуль.',
    entryDate: 'Дата',
    editHours: 'Редагувати',
    deleteHours: 'Видалити',
    updateHours: 'Зберегти зміни',
    cancelEdit: 'Скасувати',
  },
  en: {
    title: 'Monthly calendar',
    description: 'Tap a day to review money activity and log worked hours.',
    detailsTitle: 'Day details',
    emptyDay: 'No money transactions recorded for this day yet.',
    operationsShort: 'ops',
    countLabel: 'Transactions',
    workTitle: 'Worked hours',
    workDescription:
      'Choose a category, enter hours and hourly rates. Monthly totals update automatically.',
    hoursShort: 'h',
    hoursLabel: 'Hours',
    saveHours: 'Add hours',
    hoursPlaceholder: 'For example 8',
    rateTitle: 'Hourly rate',
    rateDescription: 'Separate rates for your main job and side job.',
    mainJob: 'Work',
    sideJob: 'Side job',
    totalHours: 'Total hours',
    projectedPay: 'Projected pay',
    dailyHours: 'For the day',
    dailyEarnings: 'For the day in money',
    workEmpty: 'No worked hours logged for this day yet.',
    invalidHours: 'Enter a number of hours greater than zero.',
    invalidRate: 'Hourly rate cannot be below zero.',
    entryDate: 'Date',
    editHours: 'Edit',
    deleteHours: 'Delete',
    updateHours: 'Save changes',
    cancelEdit: 'Cancel',
  },
  de: {
    title: 'Monatskalender',
    description:
      'Tippe auf einen Tag, um Geldbewegungen zu sehen und Arbeitsstunden zu erfassen.',
    detailsTitle: 'Tagesdetails',
    emptyDay: 'Für diesen Tag gibt es noch keine Geldbewegungen.',
    operationsShort: 'Vorg.',
    countLabel: 'Buchungen',
    workTitle: 'Arbeitsstunden',
    workDescription:
      'Wähle eine Kategorie, trage Stunden und Stundenlohn ein. Monatssummen werden automatisch berechnet.',
    hoursShort: 'Std',
    hoursLabel: 'Stunden',
    saveHours: 'Stunden hinzufügen',
    hoursPlaceholder: 'Zum Beispiel 8',
    rateTitle: 'Stundenlohn',
    rateDescription: 'Getrennte Sätze für Hauptjob und Nebenjob.',
    mainJob: 'Arbeit',
    sideJob: 'Nebenjob',
    totalHours: 'Stunden gesamt',
    projectedPay: 'Erwarteter Verdienst',
    dailyHours: 'Am Tag',
    dailyEarnings: 'Am Tag in Geld',
    workEmpty: 'Für diesen Tag wurden noch keine Arbeitsstunden erfasst.',
    invalidHours: 'Gib eine Stundenanzahl größer als null ein.',
    invalidRate: 'Der Stundenlohn darf nicht negativ sein.',
    entryDate: 'Datum',
    editHours: 'Bearbeiten',
    deleteHours: 'Löschen',
    updateHours: 'Änderungen speichern',
    cancelEdit: 'Abbrechen',
  },
};

function getWeekdayLabels(language: AppLanguage) {
  const formatter = new Intl.DateTimeFormat(getLocale(language), {
    weekday: 'short',
  });
  const monday = new Date(2024, 0, 1);

  return Array.from({ length: 7 }, (_, index) => {
    return formatter.format(
      new Date(
        monday.getFullYear(),
        monday.getMonth(),
        monday.getDate() + index,
      ),
    );
  });
}

function getDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function createWorkLogId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getDefaultSelectedDay(
  period: { year: number; month: number },
  operations: MoneyOperation[],
  workLogs: WorkLogEntry[],
) {
  const today = new Date();

  if (
    today.getFullYear() === period.year &&
    today.getMonth() === period.month
  ) {
    return today.getDate();
  }

  const sortedDates = [
    ...operations.map((operation) => new Date(operation.createdAt)),
    ...workLogs.map((entry) => new Date(`${entry.dateKey}T00:00:00`)),
  ].sort((left, right) => left.getTime() - right.getTime());

  if (sortedDates.length > 0) {
    return sortedDates[0].getDate();
  }

  return 1;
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

function formatDayLabel(
  year: number,
  month: number,
  day: number,
  language: AppLanguage,
) {
  return new Intl.DateTimeFormat(getLocale(language), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date(year, month, day));
}

function formatSignedAmount(
  amount: number,
  type: OperationType,
  language: AppLanguage,
  currency: AppCurrency,
) {
  return `${operationSigns[type]}${formatMoney(amount, language, currency)}`;
}

function formatHours(value: number, language: AppLanguage) {
  return new Intl.NumberFormat(getLocale(language), {
    maximumFractionDigits: 1,
  }).format(value);
}

function formatRateInputValue(value: number) {
  return value > 0 ? String(value) : '';
}

function formatEditableInputValue(value: number) {
  if (Number.isInteger(value)) {
    return String(value);
  }

  return String(value).replace('.', ',');
}

function parseDecimalInput(value: string) {
  return Number(value.replace(',', '.'));
}

function formatEntryDate(dateKey: string, language: AppLanguage) {
  const [year, month, day] = dateKey.split('-').map(Number);

  return new Intl.DateTimeFormat(getLocale(language), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, (month ?? 1) - 1, day ?? 1));
}

export function MonthlyActivityCalendar({
  currency,
  language,
  operations,
  period,
}: MonthlyActivityCalendarProps) {
  const copy = calendarCopy[language];
  const weekdayLabels = useMemo(() => getWeekdayLabels(language), [language]);
  const [workLogs, setWorkLogs] = useState<WorkLogEntry[]>(() => loadWorkLogs());
  const [workRates, setWorkRates] = useState<WorkRates>(() => loadWorkRates());
  const [selectedDay, setSelectedDay] = useState(() =>
    getDefaultSelectedDay(period, operations, loadWorkLogs()),
  );
  const [selectedWorkCategory, setSelectedWorkCategory] =
    useState<WorkCategory>('mainJob');
  const [hoursInput, setHoursInput] = useState('');
  const [workError, setWorkError] = useState('');
  const [editingWorkLogId, setEditingWorkLogId] = useState('');

  useEffect(() => {
    saveWorkLogs(workLogs);
  }, [workLogs]);

  useEffect(() => {
    saveWorkRates(workRates);
  }, [workRates]);

  useEffect(() => {
    setSelectedDay(getDefaultSelectedDay(period, operations, workLogs));
  }, [period.month, period.year, operations, workLogs]);

  const selectedDateKey = getDateKey(
    new Date(period.year, period.month, selectedDay),
  );

  useEffect(() => {
    setEditingWorkLogId('');
    setHoursInput('');
    setWorkError('');
  }, [selectedDateKey]);

  const periodPrefix = `${period.year}-${String(period.month + 1).padStart(2, '0')}`;

  const monthWorkLogs = useMemo(() => {
    return workLogs.filter((entry) => entry.dateKey.startsWith(periodPrefix));
  }, [periodPrefix, workLogs]);

  const operationsByDate = useMemo(() => {
    const groupedOperations = new Map<string, MoneyOperation[]>();

    operations.forEach((operation) => {
      const key = getDateKey(new Date(operation.createdAt));
      const currentGroup = groupedOperations.get(key) ?? [];
      currentGroup.push(operation);
      groupedOperations.set(key, currentGroup);
    });

    return groupedOperations;
  }, [operations]);

  const workLogsByDate = useMemo(() => {
    const groupedWorkLogs = new Map<string, WorkLogEntry[]>();

    monthWorkLogs.forEach((entry) => {
      const currentGroup = groupedWorkLogs.get(entry.dateKey) ?? [];
      currentGroup.push(entry);
      groupedWorkLogs.set(entry.dateKey, currentGroup);
    });

    return groupedWorkLogs;
  }, [monthWorkLogs]);

  const dayCells = useMemo(() => {
    const totalDays = new Date(period.year, period.month + 1, 0).getDate();
    const firstWeekday = new Date(period.year, period.month, 1).getDay();
    const leadingEmptyDays = (firstWeekday + 6) % 7;
    const gridSize = Math.ceil((leadingEmptyDays + totalDays) / 7) * 7;
    const todayKey = getDateKey(new Date());

    return Array.from({ length: gridSize }, (_, index) => {
      const dayNumber = index - leadingEmptyDays + 1;

      if (dayNumber < 1 || dayNumber > totalDays) {
        return {
          key: `empty-${index}`,
          dayNumber: null,
          isCurrentMonth: false,
          isToday: false,
          operations: [],
          incomeTotal: 0,
          expenseTotal: 0,
          workHours: 0,
          hasMainJob: false,
          hasSideJob: false,
        } satisfies DayCell;
      }

      const date = new Date(period.year, period.month, dayNumber);
      const key = getDateKey(date);
      const dayOperations = operationsByDate.get(key) ?? [];
      const dayWorkLogs = workLogsByDate.get(key) ?? [];
      const incomeTotal = dayOperations.reduce((total, operation) => {
        return operation.type === 'income' ? total + operation.amount : total;
      }, 0);
      const expenseTotal = dayOperations.reduce((total, operation) => {
        return operation.type === 'expense' ? total + operation.amount : total;
      }, 0);
      const workHours = dayWorkLogs.reduce((total, entry) => total + entry.hours, 0);

      return {
        key,
        dayNumber,
        isCurrentMonth: true,
        isToday: key === todayKey,
        operations: dayOperations,
        incomeTotal,
        expenseTotal,
        workHours,
        hasMainJob: dayWorkLogs.some((entry) => entry.category === 'mainJob'),
        hasSideJob: dayWorkLogs.some((entry) => entry.category === 'sideJob'),
      } satisfies DayCell;
    });
  }, [operationsByDate, period.month, period.year, workLogsByDate]);

  const selectedCell = useMemo(() => {
    return dayCells.find(
      (cell) => cell.isCurrentMonth && cell.dayNumber === selectedDay,
    );
  }, [dayCells, selectedDay]);

  const selectedOperations = useMemo(() => {
    return [...(selectedCell?.operations ?? [])].sort((left, right) => {
      return (
        new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
      );
    });
  }, [selectedCell]);

  const selectedDayWorkLogs = useMemo(() => {
    return [...(workLogsByDate.get(selectedDateKey) ?? [])].sort((left, right) => {
      return left.createdAt.localeCompare(right.createdAt);
    });
  }, [selectedDateKey, workLogsByDate]);

  const selectedIncome = selectedOperations.reduce((total, operation) => {
    return operation.type === 'income' ? total + operation.amount : total;
  }, 0);

  const selectedExpense = selectedOperations.reduce((total, operation) => {
    return operation.type === 'expense' ? total + operation.amount : total;
  }, 0);

  const totalWorkHours = monthWorkLogs.reduce((total, entry) => {
    return total + entry.hours;
  }, 0);

  const projectedWorkPay = monthWorkLogs.reduce((total, entry) => {
    return total + entry.hours * workRates[entry.category];
  }, 0);

  const selectedDayHours = selectedDayWorkLogs.reduce((total, entry) => {
    return total + entry.hours;
  }, 0);

  const selectedDayEarnings = selectedDayWorkLogs.reduce((total, entry) => {
    return total + entry.hours * workRates[entry.category];
  }, 0);

  function handleAddWorkHours() {
    const parsedHours = parseDecimalInput(hoursInput);

    if (!Number.isFinite(parsedHours) || parsedHours <= 0) {
      setWorkError(copy.invalidHours);
      return;
    }

    if (editingWorkLogId) {
      setWorkLogs((currentLogs) =>
        currentLogs.map((entry) =>
          entry.id === editingWorkLogId
            ? {
                ...entry,
                category: selectedWorkCategory,
                hours: parsedHours,
              }
            : entry,
        ),
      );
      setEditingWorkLogId('');
      setHoursInput('');
      setWorkError('');
      return;
    }

    const newEntry: WorkLogEntry = {
      id: createWorkLogId(),
      dateKey: selectedDateKey,
      category: selectedWorkCategory,
      hours: parsedHours,
      createdAt: new Date().toISOString(),
    };

    setWorkLogs((currentLogs) => [...currentLogs, newEntry]);
    setHoursInput('');
    setWorkError('');
  }

  function handleRateChange(category: WorkCategory, value: string) {
    const normalizedValue = value.trim();

    if (normalizedValue === '') {
      setWorkRates((currentRates) => ({
        ...currentRates,
        [category]: 0,
      }));
      setWorkError('');
      return;
    }

    const parsedRate = parseDecimalInput(normalizedValue);

    if (!Number.isFinite(parsedRate) || parsedRate < 0) {
      setWorkError(copy.invalidRate);
      return;
    }

    setWorkRates((currentRates) => ({
      ...currentRates,
      [category]: parsedRate,
    }));
    setWorkError('');
  }

  function handleStartEditing(entry: WorkLogEntry) {
    setSelectedWorkCategory(entry.category);
    setHoursInput(formatEditableInputValue(entry.hours));
    setEditingWorkLogId(entry.id);
    setWorkError('');
  }

  function handleCancelEditing() {
    setEditingWorkLogId('');
    setHoursInput('');
    setWorkError('');
  }

  function handleDeleteWorkLog(entryId: string) {
    setWorkLogs((currentLogs) =>
      currentLogs.filter((entry) => entry.id !== entryId),
    );

    if (editingWorkLogId === entryId) {
      handleCancelEditing();
    }
  }

  return (
    <section className="section-block" aria-labelledby="monthly-calendar-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">{copy.title}</p>
          <h2 id="monthly-calendar-title">{copy.title}</h2>
        </div>
      </div>

      <p className="calendar-panel__description">{copy.description}</p>

      <div className="calendar-grid" role="grid">
        {weekdayLabels.map((weekdayLabel) => (
          <div className="calendar-grid__weekday" key={weekdayLabel}>
            {weekdayLabel}
          </div>
        ))}

        {dayCells.map((cell) => {
          if (!cell.isCurrentMonth || !cell.dayNumber) {
            return (
              <div className="calendar-day calendar-day--ghost" key={cell.key} />
            );
          }

          return (
            <button
              className={`calendar-day${
                cell.dayNumber === selectedDay ? ' calendar-day--active' : ''
              }${cell.isToday ? ' calendar-day--today' : ''}`}
              key={cell.key}
              type="button"
              onClick={() => setSelectedDay(cell.dayNumber ?? 1)}
            >
              <div className="calendar-day__topline">
                <span className="calendar-day__number">{cell.dayNumber}</span>
                {cell.operations.length > 0 ? (
                  <span className="calendar-day__count">
                    {cell.operations.length} {copy.operationsShort}
                  </span>
                ) : null}
              </div>

              {cell.workHours > 0 ? (
                <div className="calendar-day__work">
                  {formatHours(cell.workHours, language)} {copy.hoursShort}
                </div>
              ) : null}

              <div className="calendar-day__signals" aria-hidden="true">
                {cell.incomeTotal > 0 ? (
                  <span className="calendar-day__signal calendar-day__signal--income" />
                ) : null}
                {cell.expenseTotal > 0 ? (
                  <span className="calendar-day__signal calendar-day__signal--expense" />
                ) : null}
                {cell.operations.some(
                  (operation) =>
                    operation.type === 'toReserve' ||
                    operation.type === 'fromReserve',
                ) ? (
                  <span className="calendar-day__signal calendar-day__signal--reserve" />
                ) : null}
                {cell.hasMainJob ? (
                  <span className="calendar-day__signal calendar-day__signal--work" />
                ) : null}
                {cell.hasSideJob ? (
                  <span className="calendar-day__signal calendar-day__signal--side" />
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      <div className="calendar-detail">
        <div className="calendar-detail__header">
          <div>
            <p className="section-kicker">{copy.detailsTitle}</p>
            <h3 className="calendar-detail__title">
              {formatDayLabel(
                period.year,
                period.month,
                selectedDay,
                language,
              )}
            </h3>
          </div>
        </div>

        <div className="calendar-detail__stats">
          <div className="calendar-detail__stat calendar-detail__stat--income">
            <span>+</span>
            <strong>{formatMoney(selectedIncome, language, currency)}</strong>
          </div>
          <div className="calendar-detail__stat calendar-detail__stat--expense">
            <span>-</span>
            <strong>{formatMoney(selectedExpense, language, currency)}</strong>
          </div>
          <div className="calendar-detail__stat">
            <span>{copy.countLabel}</span>
            <strong>{selectedOperations.length}</strong>
          </div>
        </div>

        <div className="calendar-detail__list">
          {selectedOperations.length > 0 ? (
            selectedOperations.map((operation) => {
              const tone = getOperationTone(operation.type);
              const categoryText = operation.category
                ? getCategoryLabel(
                    operation.category as OperationCategory,
                    language,
                  )
                : null;

              return (
                <article className="calendar-entry" key={operation.id}>
                  <div className={`calendar-entry__icon calendar-entry__icon--${tone}`}>
                    {operationSigns[operation.type]}
                  </div>

                  <div className="calendar-entry__content">
                    <strong>{getOperationShortLabel(operation.type, language)}</strong>
                    <span>{categoryText ?? operation.title}</span>
                  </div>

                  <strong
                    className={`calendar-entry__amount calendar-entry__amount--${tone}`}
                  >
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
            <p className="empty-state">{copy.emptyDay}</p>
          )}
        </div>
      </div>

      <div className="work-tracker">
        <div className="section-heading">
          <div>
            <p className="section-kicker">{copy.workTitle}</p>
            <h3 className="calendar-detail__title">{copy.workTitle}</h3>
          </div>
        </div>

        <p className="calendar-panel__description work-tracker__description">
          {copy.workDescription}
        </p>

        <div className="work-tracker__summary">
          <div className="work-tracker__summary-card">
            <span>{copy.totalHours}</span>
            <strong>
              {formatHours(totalWorkHours, language)} {copy.hoursShort}
            </strong>
          </div>

          <div className="work-tracker__summary-card">
            <span>{copy.projectedPay}</span>
            <strong>{formatMoney(projectedWorkPay, language, currency)}</strong>
          </div>

          <div className="work-tracker__summary-card">
            <span>{copy.dailyHours}</span>
            <strong>
              {formatHours(selectedDayHours, language)} {copy.hoursShort}
            </strong>
          </div>

          <div className="work-tracker__summary-card">
            <span>{copy.dailyEarnings}</span>
            <strong>{formatMoney(selectedDayEarnings, language, currency)}</strong>
          </div>
        </div>

        <div className="work-tracker__rates">
          <div className="work-tracker__rate-card">
            <strong>{copy.mainJob}</strong>
            <span>{copy.rateTitle}</span>
            <input
              className="work-tracker__input"
              type="number"
              min="0"
              step="0.5"
              value={formatRateInputValue(workRates.mainJob)}
              onChange={(event) =>
                handleRateChange('mainJob', event.target.value)
              }
            />
          </div>

          <div className="work-tracker__rate-card">
            <strong>{copy.sideJob}</strong>
            <span>{copy.rateTitle}</span>
            <input
              className="work-tracker__input"
              type="number"
              min="0"
              step="0.5"
              value={formatRateInputValue(workRates.sideJob)}
              onChange={(event) =>
                handleRateChange('sideJob', event.target.value)
              }
            />
          </div>
        </div>

        <p className="work-tracker__hint">{copy.rateDescription}</p>

        <div className="work-tracker__controls">
          <div className="work-tracker__categories" role="group" aria-label={copy.workTitle}>
            {workCategories.map((category) => {
              const isActive = category === selectedWorkCategory;
              const label =
                category === 'mainJob' ? copy.mainJob : copy.sideJob;

              return (
                <button
                  className={
                    isActive
                      ? 'work-tracker__category work-tracker__category--active'
                      : 'work-tracker__category'
                  }
                  key={category}
                  type="button"
                  onClick={() => setSelectedWorkCategory(category)}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="work-tracker__entry-form">
            <input
              className="work-tracker__input"
              type="number"
              min="0"
              step="0.5"
              placeholder={copy.hoursPlaceholder}
              value={hoursInput}
              onChange={(event) => {
                setHoursInput(event.target.value);
                if (workError) {
                  setWorkError('');
                }
              }}
            />

            <button
              className="work-tracker__submit"
              type="button"
              onClick={handleAddWorkHours}
            >
              {editingWorkLogId ? copy.updateHours : copy.saveHours}
            </button>
          </div>
        </div>

        {editingWorkLogId ? (
          <button
            className="work-tracker__cancel"
            type="button"
            onClick={handleCancelEditing}
          >
            {copy.cancelEdit}
          </button>
        ) : null}

        {workError ? <p className="work-tracker__error">{workError}</p> : null}

        <div className="work-tracker__day-list">
          {selectedDayWorkLogs.length > 0 ? (
            selectedDayWorkLogs.map((entry) => {
              const label =
                entry.category === 'mainJob' ? copy.mainJob : copy.sideJob;
              const pay = entry.hours * workRates[entry.category];

              return (
                <article className="work-log-entry" key={entry.id}>
                  <div className="work-log-entry__main">
                    <div className="work-log-entry__meta">
                      <strong>{label}</strong>
                      <span>
                        {copy.entryDate}: {formatEntryDate(entry.dateKey, language)}
                      </span>
                      <span>
                        {formatHours(entry.hours, language)} {copy.hoursShort}
                      </span>
                    </div>

                    <div className="work-log-entry__actions">
                      <button
                        className="work-log-entry__edit"
                        type="button"
                        onClick={() => handleStartEditing(entry)}
                      >
                        {copy.editHours}
                      </button>

                      <button
                        className="work-log-entry__delete"
                        type="button"
                        onClick={() => handleDeleteWorkLog(entry.id)}
                      >
                        {copy.deleteHours}
                      </button>
                    </div>
                  </div>

                  <strong className="work-log-entry__pay">
                    {formatMoney(pay, language, currency)}
                  </strong>
                </article>
              );
            })
          ) : (
            <p className="empty-state">{copy.workEmpty}</p>
          )}
        </div>
      </div>
    </section>
  );
}
