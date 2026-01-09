import { Transaction, TransactionType } from '../types';

// Helper to parse dates like "15 Oct 2023" to "2023-10-15"
const parseFriendlyDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return new Date().toISOString().split('T')[0];
  return date.toISOString().split('T')[0];
};

// Helper to enforce the global string replacement rule
const normalizeReference = (ref: string): string => {
  const targetNum = "733070 587407";
  const suffix = " to R Mackay";
  
  // If it contains the number but NOT the suffix immediately after (allowing for whitespace), append it.
  // We strictly replace the number with the number + suffix to ensure consistency.
  if (ref.includes(targetNum)) {
    // Check if it already has the suffix to avoid double addition
    if (!ref.includes(targetNum + suffix)) {
       return ref.replace(targetNum, targetNum + suffix);
    }
  }
  return ref;
};

// DATASET 1: Osko / Rent Payments
const rentDataRaw = [
  { date: "15 Oct 2023", desc: "Osko Payment", ref: "to Robbie Mackay", debit: 700.0, bal: 22.8 },
  { date: "2 May 2024", desc: "Osko Payment", ref: "to Robbie Mackay", debit: 600.0, bal: 416.43 },
  { date: "26 May 2024", desc: "Osko Payment", ref: "Rent all paid up · 733070 587407", debit: 320.0, bal: 340.83 }, // Manual adjustment for normalization test
  { date: "17 Jul 2024", desc: "Osko Payment", ref: "to R Mackay", debit: 200.0, bal: 180.0 },
  { date: "21 Jul 2024", desc: "Osko Payment", ref: "Rent · to R Mackay", debit: 200.0, bal: 460.7 },
  { date: "4 Aug 2024", desc: "Osko Payment", ref: "Rent · to R Mackay", debit: 400.0, bal: 461.07 },
  { date: "18 Aug 2024", desc: "Osko Payment", ref: "(d) · 733070 587407 to R Mackay", debit: 200.0, bal: 290.7 },
  { date: "18 Aug 2024", desc: "Osko Payment", ref: "Rent · 733070 587407", debit: 400.0, bal: 490.7 }, // Manual adjustment for normalization test
  { date: "15 Sep 2024", desc: "Osko Payment", ref: "Rent · 733070 587407 to R Mackay", debit: 400.0, bal: 355.7 },
  { date: "10 Nov 2024", desc: "Osko Payment", ref: "Rent · to R MACKAY", debit: 400.0, bal: 479.0 },
  { date: "8 Dec 2024", desc: "Osko Payment", ref: "rent, smokes, 20 bucks · to R MACKAY", debit: 480.0, bal: 319.0 },
];

// DATASET 2: General History
const generalDataRaw = [
  { date: "2023-03-29", ref: "653573", comment: "to R Mackay", debit: 550.0, bal: 40.0 },
  { date: "2023-05-24", ref: "972638", comment: "to R Mackay", debit: 300.0, bal: 106.47 },
  { date: "2023-06-01", ref: "804165", comment: "to R Mackay", debit: 200.0, bal: 118.97 },
  { date: "2023-08-30", ref: "495954", comment: "to R Mackay", debit: 200.0, bal: 250.0 },
  { date: "2023-09-13", ref: "659417", comment: "to R Mackay", debit: 250.0, bal: 35.0 },
  { date: "2023-11-16", ref: "020152", comment: "to R Mackay", debit: 200.0, bal: 888.0 },
  // 2024
  { date: "2024-01-17", ref: "771463", comment: "to R Mackay", debit: 334.0, bal: 100.0 },
  { date: "2024-01-29", ref: "941401", comment: "to R Mackay", debit: 270.0, bal: 375.42 },
  { date: "2024-01-29", ref: "301555", comment: "to R Mackay", debit: 270.0, bal: 645.42 },
  { date: "2024-01-29", ref: "304856", comment: "to R Mackay", debit: 350.0, bal: 25.42 },
  { date: "2024-03-28", ref: "571313", comment: "to R Mackay", debit: 200.0, bal: 3.29 },
  { date: "2024-04-29", ref: "520371", comment: "to Robbie James Mackay (Effective 28 Apr)", debit: 350.0, bal: 0.0 },
  { date: "2024-06-10", ref: "128015", comment: "to R Mackay (Effective 09 Jun)", debit: 430.0, bal: 116.0 },
  { date: "2024-06-25", ref: "472755", comment: "to Robbie James Mackay", debit: 420.0, bal: 0.0 },
  { date: "2024-07-10", ref: "064398", comment: "to Robbie James Mackay", debit: 200.0, bal: 0.02 },
  { date: "2024-07-10", ref: "", comment: "Payment from Mackay Cruise James", debit: 0.0, bal: 390.02 },
  { date: "2024-07-17", ref: "346329", comment: "to Robbie James Mackay", debit: 200.0, bal: 0.0 },
  { date: "2024-07-17", ref: "358573", comment: "to Robbie James Mackay", debit: 200.0, bal: 200.0 },
  { date: "2024-09-02", ref: "", comment: "to Robbie James Mackay (Effective 01 Sep)", debit: 400.0, bal: 176.03 },
  { date: "2024-09-30", ref: "", comment: "to Robbie James Mackay (Effective 29 Sep)", debit: 400.0, bal: 250.63 },
  { date: "2024-09-30", ref: "", comment: "Payment from Mackay Cruise James (Eff 29 Sep)", debit: 0.0, bal: 1027.63 },
  { date: "2024-10-14", ref: "", comment: "to R Mackay (Effective 13 Oct)", debit: 400.0, bal: 244.0 },
  { date: "2024-10-28", ref: "", comment: "to Robbie James Mackay (Effective 27 Oct)", debit: 400.0, bal: 57.36 },
  { date: "2024-10-28", ref: "", comment: "Payment from Mackay Cruise James (Eff 27 Oct)", debit: 0.0, bal: 957.36 },
  { date: "2024-11-25", ref: "", comment: "to Robbie James Mackay (Effective 24 Nov)", debit: 400.0, bal: 250.62 },
];

export const getRentTransactions = (): Transaction[] => {
  return rentDataRaw.map((item, index) => ({
    id: `rent-${index}`,
    date: parseFriendlyDate(item.date),
    description: item.desc,
    reference: normalizeReference(item.ref),
    debit: item.debit,
    balance: item.bal,
    type: TransactionType.RENT_OSKO
  }));
};

export const getGeneralTransactions = (): Transaction[] => {
  return generalDataRaw.map((item, index) => ({
    id: `gen-${index}`,
    date: item.date,
    description: item.comment,
    reference: normalizeReference(item.ref || 'N/A'),
    debit: item.debit,
    balance: item.bal,
    type: TransactionType.GENERAL
  }));
};

export const getAllTransactions = (): Transaction[] => {
    return [...getRentTransactions(), ...getGeneralTransactions()].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}