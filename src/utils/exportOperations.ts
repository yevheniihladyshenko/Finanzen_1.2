import type { MoneyOperation } from '../types/money';

type OperationsExportData = {
  version: 1;
  exportedAt: string;
  operations: MoneyOperation[];
};

function createExportFileName() {
  const date = new Date().toISOString().slice(0, 10);

  return `finanzen-backup-${date}.json`;
}

export function exportOperationsToJson(operations: MoneyOperation[]): boolean {
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    typeof Blob === 'undefined' ||
    typeof URL === 'undefined'
  ) {
    return false;
  }

  const exportData: OperationsExportData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    operations,
  };

  const json = JSON.stringify(exportData, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  try {
    const link = document.createElement('a');
    link.href = url;
    link.download = createExportFileName();
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.append(link);
    link.click();
    link.remove();

    return true;
  } catch {
    return false;
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}
