export type WorkCategory = 'mainJob' | 'sideJob';

export type WorkLogEntry = {
  id: string;
  dateKey: string;
  category: WorkCategory;
  hours: number;
  createdAt: string;
};

export type WorkRates = Record<WorkCategory, number>;
