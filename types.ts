export enum TransactionType {
  RENT_OSKO = 'RENT_OSKO',
  GENERAL = 'GENERAL'
}

export interface Transaction {
  id: string;
  date: string; // ISO format YYYY-MM-DD
  description: string;
  reference: string;
  debit: number;
  balance: number | null;
  type: TransactionType;
  category?: string; // Derived from description
}

export interface SummaryStats {
  totalDebit: number;
  year2023: number;
  year2024: number;
  transactionCount: number;
}

export interface ChartDataPoint {
  date: string;
  amount: number;
}