import type {
  ExpenseCategory,
  IncomeCategory,
  OperationCategory,
  OperationType,
} from '../types/money';

export type AppLanguage = 'uk' | 'en' | 'de';
export type AppCurrency = 'UAH' | 'EUR' | 'USD';

type TranslationDictionary = {
  app: {
    profileLabel: string;
    periodTitle: string;
    previousMonth: string;
    nextMonth: string;
  };
  nav: {
    ariaLabel: string;
    home: string;
    operations: string;
    reserve: string;
    settings: string;
  };
  sections: {
    home: {
      eyebrow: string;
      title: string;
      description: string;
    };
    operations: {
      eyebrow: string;
      title: string;
      description: string;
    };
    reserve: {
      eyebrow: string;
      title: string;
      description: string;
    };
    settings: {
      eyebrow: string;
      title: string;
      description: string;
    };
  };
  balance: {
    eyebrow: string;
    title: string;
    total: string;
    currentState: string;
    caption: string;
    available: string;
    reserve: string;
    mainBalance: string;
    savedMoney: string;
    income: string;
    expense: string;
    totalIncome: string;
    totalExpense: string;
  };
  quickActions: {
    eyebrow: string;
    title: string;
    income: string;
    incomeDescription: string;
    expense: string;
    expenseDescription: string;
    toReserve: string;
    toReserveDescription: string;
    fromReserve: string;
    fromReserveDescription: string;
  };
  analytics: {
    eyebrow: string;
    title: string;
    percentOfExpenses: string;
    empty: string;
    uncategorized: string;
  };
  transactions: {
    eyebrow: string;
    title: string;
    filtersAriaLabel: string;
    all: string;
    income: string;
    expense: string;
    incomeShort: string;
    expenseShort: string;
    toReserveShort: string;
    fromReserveShort: string;
    empty: string;
  };
  backup: {
    eyebrow: string;
    title: string;
    exportButton: string;
    success: string;
    unavailable: string;
  };
  reserveSection: {
    eyebrow: string;
    title: string;
    currentReserve: string;
    reserveOperations: string;
  };
  settings: {
    eyebrow: string;
    title: string;
    themeLabel: string;
    lightThemeDescription: string;
    darkThemeDescription: string;
    enableDark: string;
    enableLight: string;
    languageLabel: string;
    languageDescription: string;
    languageNote: string;
    currencyLabel: string;
    currencyDescription: string;
    currencyNote: string;
    ukrainian: string;
    english: string;
    german: string;
    hryvnia: string;
    euro: string;
    dollar: string;
  };
  modal: {
    eyebrow: string;
    amount: string;
    category: string;
    optional: string;
    noCategory: string;
    cancel: string;
    save: string;
    incomeTitle: string;
    expenseTitle: string;
    toReserveTitle: string;
    fromReserveTitle: string;
    incomeDescription: string;
    expenseDescription: string;
    toReserveDescription: string;
    fromReserveDescription: string;
  };
  validation: {
    amountRequired: string;
    notEnoughAvailableForExpense: string;
    notEnoughAvailableForReserve: string;
    notEnoughReserve: string;
  };
  categories: Record<OperationCategory, string>;
};

export const languageLocaleMap: Record<AppLanguage, string> = {
  uk: 'uk-UA',
  en: 'en-US',
  de: 'de-DE',
};

const translations: Record<AppLanguage, TranslationDictionary> = {
  uk: {
    app: {
      profileLabel: 'Профіль',
      periodTitle: 'Період',
      previousMonth: 'Попередній місяць',
      nextMonth: 'Наступний місяць',
    },
    nav: {
      ariaLabel: 'Основна навігація',
      home: 'Огляд',
      operations: 'Історія',
      reserve: 'Резерв',
      settings: 'Налаштування',
    },
    sections: {
      home: {
        eyebrow: 'Огляд',
        title: 'Мої фінанси',
        description:
          'Щоденний фінансовий центр із чистою структурою та фокусом на балансі.',
      },
      operations: {
        eyebrow: 'Історія',
        title: 'Усі операції',
        description:
          'Швидкий доступ до руху коштів, фільтрів і детального журналу.',
      },
      reserve: {
        eyebrow: 'Резерв',
        title: 'Фонд безпеки',
        description:
          'Окремий простір для відкладених коштів, прогресу та контролю резерву.',
      },
      settings: {
        eyebrow: 'Налаштування',
        title: 'Параметри застосунку',
        description:
          'Керування темою, мовою та базовими системними опціями.',
      },
    },
    balance: {
      eyebrow: 'Огляд',
      title: 'Фінансовий стан',
      total: 'Загалом',
      currentState: 'Стан на зараз',
      caption:
        'Усі гроші в одному погляді: доступний баланс плюс резерв.',
      available: 'Доступно',
      reserve: 'Резерв',
      mainBalance: 'Основний баланс',
      savedMoney: 'Відкладені кошти',
      income: 'Доходи',
      expense: 'Витрати',
      totalIncome: 'Усі додані доходи',
      totalExpense: 'Усі додані витрати',
    },
    quickActions: {
      eyebrow: 'Дії',
      title: 'Швидкі операції',
      income: 'Додати дохід',
      incomeDescription: 'Зарахування',
      expense: 'Додати витрату',
      expenseDescription: 'Списання',
      toReserve: 'В резерв',
      toReserveDescription: 'Відкласти',
      fromReserve: 'З резерву',
      fromReserveDescription: 'Повернути',
    },
    analytics: {
      eyebrow: 'Аналітика',
      title: 'Витрати по категоріях',
      percentOfExpenses: 'від витрат',
      empty: 'Ще немає витрат для аналітики.',
      uncategorized: 'Без категорії',
    },
    transactions: {
      eyebrow: 'Історія',
      title: 'Операції',
      filtersAriaLabel: 'Фільтр операцій',
      all: 'Усі',
      income: 'Доходи',
      expense: 'Витрати',
      incomeShort: 'Дохід',
      expenseShort: 'Витрата',
      toReserveShort: 'В резерв',
      fromReserveShort: 'З резерву',
      empty: 'Немає операцій для цього фільтра.',
    },
    backup: {
      eyebrow: 'Backup',
      title: 'Резервна копія',
      exportButton: 'Експорт даних',
      success: 'JSON-файл збережено.',
      unavailable: 'Експорт недоступний у цьому середовищі.',
    },
    reserveSection: {
      eyebrow: 'Резерв',
      title: 'Рух резервних коштів',
      currentReserve: 'Зараз у резерві',
      reserveOperations: 'Операцій резерву',
    },
    settings: {
      eyebrow: 'Налаштування',
      title: 'Параметри застосунку',
      themeLabel: 'Тема',
      lightThemeDescription: 'Світла тема з теплим фінансовим настроєм',
      darkThemeDescription: 'Темна тема для вечірнього використання',
      enableDark: 'Увімкнути темну',
      enableLight: 'Увімкнути світлу',
      languageLabel: 'Мова',
      languageDescription: 'Оберіть мову інтерфейсу застосунку',
      languageNote:
        'Мова змінює заголовки, секції, модалки й службові тексти.',
      currencyLabel: 'Валюта',
      currencyDescription: 'Оберіть валюту для відображення всіх сум',
      currencyNote:
        'Валюта змінює лише відображення сум і не змінює збережені значення.',
      ukrainian: 'Українська',
      english: 'English',
      german: 'Deutsch',
      hryvnia: 'Гривня',
      euro: 'Євро',
      dollar: 'Долар',
    },
    modal: {
      eyebrow: 'Нова операція',
      amount: 'Сума',
      category: 'Категорія',
      optional: 'Необов’язково',
      noCategory: 'Без категорії',
      cancel: 'Скасувати',
      save: 'Зберегти',
      incomeTitle: 'Додати дохід',
      expenseTitle: 'Додати витрату',
      toReserveTitle: 'Переказ у резерв',
      fromReserveTitle: 'Повернення з резерву',
      incomeDescription: 'Сума буде додана до доступного балансу.',
      expenseDescription: 'Сума буде списана з доступного балансу.',
      toReserveDescription:
        'Сума буде перенесена з доступного балансу в резерв.',
      fromReserveDescription:
        'Сума буде повернена з резерву в доступний баланс.',
    },
    validation: {
      amountRequired: 'Введи суму більше нуля.',
      notEnoughAvailableForExpense:
        'Недостатньо коштів у доступному балансі.',
      notEnoughAvailableForReserve:
        'Не можна перевести в резерв більше, ніж доступно.',
      notEnoughReserve:
        'Не можна повернути з резерву більше, ніж є в резерві.',
    },
    categories: {
      food: 'Їжа',
      transport: 'Транспорт',
      housing: 'Житло',
      otherExpense: 'Інше',
      salary: 'Зарплата',
      sideJob: 'Підробіток',
      otherIncome: 'Інше',
    },
  },
  en: {
    app: {
      profileLabel: 'Profile',
      periodTitle: 'Period',
      previousMonth: 'Previous month',
      nextMonth: 'Next month',
    },
    nav: {
      ariaLabel: 'Main navigation',
      home: 'Overview',
      operations: 'History',
      reserve: 'Reserve',
      settings: 'Settings',
    },
    sections: {
      home: {
        eyebrow: 'Overview',
        title: 'My finances',
        description:
          'Your daily finance hub with a clean structure and a strong focus on balance.',
      },
      operations: {
        eyebrow: 'History',
        title: 'All transactions',
        description:
          'Fast access to money flow, filters, and a more premium activity journal.',
      },
      reserve: {
        eyebrow: 'Reserve',
        title: 'Safety fund',
        description:
          'A dedicated space for saved money, progress, and reserve control.',
      },
      settings: {
        eyebrow: 'Settings',
        title: 'App preferences',
        description:
          'Manage theme, language, and the essential app options.',
      },
    },
    balance: {
      eyebrow: 'Overview',
      title: 'Financial snapshot',
      total: 'Total',
      currentState: 'Current state',
      caption: 'All your money in one glance: available balance plus reserve.',
      available: 'Available',
      reserve: 'Reserve',
      mainBalance: 'Main balance',
      savedMoney: 'Saved money',
      income: 'Income',
      expense: 'Expenses',
      totalIncome: 'All added income',
      totalExpense: 'All added expenses',
    },
    quickActions: {
      eyebrow: 'Actions',
      title: 'Quick actions',
      income: 'Add income',
      incomeDescription: 'Incoming funds',
      expense: 'Add expense',
      expenseDescription: 'Money out',
      toReserve: 'To reserve',
      toReserveDescription: 'Set aside',
      fromReserve: 'From reserve',
      fromReserveDescription: 'Return back',
    },
    analytics: {
      eyebrow: 'Analytics',
      title: 'Expenses by category',
      percentOfExpenses: 'of expenses',
      empty: 'No expenses yet for analytics.',
      uncategorized: 'No category',
    },
    transactions: {
      eyebrow: 'History',
      title: 'Transactions',
      filtersAriaLabel: 'Transaction filter',
      all: 'All',
      income: 'Income',
      expense: 'Expenses',
      incomeShort: 'Income',
      expenseShort: 'Expense',
      toReserveShort: 'To reserve',
      fromReserveShort: 'From reserve',
      empty: 'No transactions for this filter.',
    },
    backup: {
      eyebrow: 'Backup',
      title: 'Data backup',
      exportButton: 'Export data',
      success: 'JSON file saved.',
      unavailable: 'Export is not available in this environment.',
    },
    reserveSection: {
      eyebrow: 'Reserve',
      title: 'Reserve activity',
      currentReserve: 'Currently in reserve',
      reserveOperations: 'Reserve operations',
    },
    settings: {
      eyebrow: 'Settings',
      title: 'App preferences',
      themeLabel: 'Theme',
      lightThemeDescription: 'Light theme with a warm fintech feel',
      darkThemeDescription: 'Dark theme for evening use',
      enableDark: 'Enable dark',
      enableLight: 'Enable light',
      languageLabel: 'Language',
      languageDescription: 'Choose the interface language',
      languageNote:
        'Language updates headings, sections, dialogs, and support text.',
      currencyLabel: 'Currency',
      currencyDescription: 'Choose the currency for displaying all amounts',
      currencyNote:
        'Currency only changes how amounts are shown and does not change saved values.',
      ukrainian: 'Ukrainian',
      english: 'English',
      german: 'Deutsch',
      hryvnia: 'Hryvnia',
      euro: 'Euro',
      dollar: 'Dollar',
    },
    modal: {
      eyebrow: 'New transaction',
      amount: 'Amount',
      category: 'Category',
      optional: 'Optional',
      noCategory: 'No category',
      cancel: 'Cancel',
      save: 'Save',
      incomeTitle: 'Add income',
      expenseTitle: 'Add expense',
      toReserveTitle: 'Move to reserve',
      fromReserveTitle: 'Move from reserve',
      incomeDescription: 'The amount will be added to the available balance.',
      expenseDescription:
        'The amount will be deducted from the available balance.',
      toReserveDescription:
        'The amount will be moved from the available balance to reserve.',
      fromReserveDescription:
        'The amount will be moved from reserve back to the available balance.',
    },
    validation: {
      amountRequired: 'Enter an amount greater than zero.',
      notEnoughAvailableForExpense:
        'There is not enough money in the available balance.',
      notEnoughAvailableForReserve:
        'You cannot move more to reserve than is currently available.',
      notEnoughReserve:
        'You cannot move more from reserve than is currently saved there.',
    },
    categories: {
      food: 'Food',
      transport: 'Transport',
      housing: 'Housing',
      otherExpense: 'Other',
      salary: 'Salary',
      sideJob: 'Side job',
      otherIncome: 'Other',
    },
  },
  de: {
    app: {
      profileLabel: 'Profil',
      periodTitle: 'Zeitraum',
      previousMonth: 'Vorheriger Monat',
      nextMonth: 'Nächster Monat',
    },
    nav: {
      ariaLabel: 'Hauptnavigation',
      home: 'Übersicht',
      operations: 'Verlauf',
      reserve: 'Reserve',
      settings: 'Einstellungen',
    },
    sections: {
      home: {
        eyebrow: 'Übersicht',
        title: 'Meine Finanzen',
        description:
          'Dein tägliches Finanzzentrum mit klarer Struktur und Fokus auf dem Kontostand.',
      },
      operations: {
        eyebrow: 'Verlauf',
        title: 'Alle Buchungen',
        description:
          'Schneller Zugriff auf Geldbewegungen, Filter und ein hochwertigeres Journal.',
      },
      reserve: {
        eyebrow: 'Reserve',
        title: 'Sicherheitsrücklage',
        description:
          'Ein eigener Bereich für Rücklagen, Fortschritt und Reserve-Kontrolle.',
      },
      settings: {
        eyebrow: 'Einstellungen',
        title: 'App-Einstellungen',
        description:
          'Verwalte Theme, Sprache und die wichtigsten Optionen der App.',
      },
    },
    balance: {
      eyebrow: 'Übersicht',
      title: 'Finanzstatus',
      total: 'Gesamt',
      currentState: 'Aktueller Stand',
      caption: 'Alles auf einen Blick: verfügbares Guthaben plus Reserve.',
      available: 'Verfügbar',
      reserve: 'Reserve',
      mainBalance: 'Hauptsaldo',
      savedMoney: 'Zurückgelegtes Geld',
      income: 'Einnahmen',
      expense: 'Ausgaben',
      totalIncome: 'Alle erfassten Einnahmen',
      totalExpense: 'Alle erfassten Ausgaben',
    },
    quickActions: {
      eyebrow: 'Aktionen',
      title: 'Schnelle Aktionen',
      income: 'Einnahme hinzufügen',
      incomeDescription: 'Geldeingang',
      expense: 'Ausgabe hinzufügen',
      expenseDescription: 'Abbuchung',
      toReserve: 'In Reserve',
      toReserveDescription: 'Zurücklegen',
      fromReserve: 'Aus Reserve',
      fromReserveDescription: 'Zurückholen',
    },
    analytics: {
      eyebrow: 'Analyse',
      title: 'Ausgaben nach Kategorien',
      percentOfExpenses: 'der Ausgaben',
      empty: 'Noch keine Ausgaben für die Analyse.',
      uncategorized: 'Ohne Kategorie',
    },
    transactions: {
      eyebrow: 'Verlauf',
      title: 'Buchungen',
      filtersAriaLabel: 'Buchungsfilter',
      all: 'Alle',
      income: 'Einnahmen',
      expense: 'Ausgaben',
      incomeShort: 'Einnahme',
      expenseShort: 'Ausgabe',
      toReserveShort: 'In Reserve',
      fromReserveShort: 'Aus Reserve',
      empty: 'Keine Buchungen für diesen Filter.',
    },
    backup: {
      eyebrow: 'Backup',
      title: 'Datensicherung',
      exportButton: 'Daten exportieren',
      success: 'JSON-Datei gespeichert.',
      unavailable: 'Export ist in dieser Umgebung nicht verfügbar.',
    },
    reserveSection: {
      eyebrow: 'Reserve',
      title: 'Reservebewegungen',
      currentReserve: 'Aktuell in Reserve',
      reserveOperations: 'Reserve-Buchungen',
    },
    settings: {
      eyebrow: 'Einstellungen',
      title: 'App-Einstellungen',
      themeLabel: 'Theme',
      lightThemeDescription: 'Helles Theme mit warmer Fintech-Stimmung',
      darkThemeDescription: 'Dunkles Theme für den Abend',
      enableDark: 'Dunkel aktivieren',
      enableLight: 'Hell aktivieren',
      languageLabel: 'Sprache',
      languageDescription: 'Wähle die Sprache der Benutzeroberfläche',
      languageNote:
        'Die Sprache aktualisiert Überschriften, Bereiche, Dialoge und Hilfetexte.',
      currencyLabel: 'Währung',
      currencyDescription: 'Wähle die Währung für die Anzeige aller Beträge',
      currencyNote:
        'Die Währung ändert nur die Darstellung der Beträge und nicht die gespeicherten Werte.',
      ukrainian: 'Ukrainisch',
      english: 'English',
      german: 'Deutsch',
      hryvnia: 'Hrywnja',
      euro: 'Euro',
      dollar: 'Dollar',
    },
    modal: {
      eyebrow: 'Neue Buchung',
      amount: 'Betrag',
      category: 'Kategorie',
      optional: 'Optional',
      noCategory: 'Ohne Kategorie',
      cancel: 'Abbrechen',
      save: 'Speichern',
      incomeTitle: 'Einnahme hinzufügen',
      expenseTitle: 'Ausgabe hinzufügen',
      toReserveTitle: 'In Reserve verschieben',
      fromReserveTitle: 'Aus Reserve zurückholen',
      incomeDescription:
        'Der Betrag wird dem verfügbaren Guthaben hinzugefügt.',
      expenseDescription:
        'Der Betrag wird vom verfügbaren Guthaben abgezogen.',
      toReserveDescription:
        'Der Betrag wird vom verfügbaren Guthaben in die Reserve verschoben.',
      fromReserveDescription:
        'Der Betrag wird aus der Reserve zurück ins verfügbare Guthaben verschoben.',
    },
    validation: {
      amountRequired: 'Gib einen Betrag größer als null ein.',
      notEnoughAvailableForExpense:
        'Nicht genug Geld im verfügbaren Guthaben.',
      notEnoughAvailableForReserve:
        'Es kann nicht mehr in die Reserve verschoben werden als verfügbar ist.',
      notEnoughReserve:
        'Es kann nicht mehr aus der Reserve zurückgeholt werden als vorhanden ist.',
    },
    categories: {
      food: 'Essen',
      transport: 'Transport',
      housing: 'Wohnen',
      otherExpense: 'Sonstiges',
      salary: 'Gehalt',
      sideJob: 'Nebenjob',
      otherIncome: 'Sonstiges',
    },
  },
};

export function getTranslations(language: AppLanguage) {
  return translations[language];
}

export function getLocale(language: AppLanguage) {
  return languageLocaleMap[language];
}

export function formatMoney(
  amount: number,
  language: AppLanguage,
  currency: AppCurrency,
) {
  return new Intl.NumberFormat(getLocale(language), {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getOperationTitle(
  type: OperationType,
  language: AppLanguage,
): string {
  const modal = translations[language].modal;

  if (type === 'income') {
    return modal.incomeTitle;
  }

  if (type === 'expense') {
    return modal.expenseTitle;
  }

  if (type === 'toReserve') {
    return modal.toReserveTitle;
  }

  return modal.fromReserveTitle;
}

export function getOperationShortLabel(
  type: OperationType,
  language: AppLanguage,
): string {
  const transactionTexts = translations[language].transactions;

  if (type === 'income') {
    return transactionTexts.incomeShort;
  }

  if (type === 'expense') {
    return transactionTexts.expenseShort;
  }

  if (type === 'toReserve') {
    return transactionTexts.toReserveShort;
  }

  return transactionTexts.fromReserveShort;
}

export function getCategoryLabel(
  category: OperationCategory,
  language: AppLanguage,
): string {
  return translations[language].categories[category];
}

export function getLanguageLabel(language: AppLanguage, value: AppLanguage) {
  const settings = translations[language].settings;

  if (value === 'uk') {
    return settings.ukrainian;
  }

  if (value === 'en') {
    return settings.english;
  }

  return settings.german;
}

export function getCurrencyLabel(
  language: AppLanguage,
  currency: AppCurrency,
) {
  const settings = translations[language].settings;

  if (currency === 'UAH') {
    return settings.hryvnia;
  }

  if (currency === 'EUR') {
    return settings.euro;
  }

  return settings.dollar;
}

export const expenseCategoryOrder: ExpenseCategory[] = [
  'food',
  'transport',
  'housing',
  'otherExpense',
];

export const incomeCategoryOrder: IncomeCategory[] = [
  'salary',
  'sideJob',
  'otherIncome',
];
