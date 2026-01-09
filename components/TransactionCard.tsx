import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';

interface Props {
  transaction: Transaction;
}

const TransactionCard: React.FC<Props> = ({ transaction }) => {
  const [copied, setCopied] = useState(false);
  const isDebit = transaction.debit > 0;
  const dateObj = new Date(transaction.date);
  const day = dateObj.getDate();
  const month = dateObj.toLocaleString('default', { month: 'short' });
  const year = dateObj.getFullYear();

  const handleCopy = () => {
    // Simulate copy action
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
        onClick={handleCopy}
        className="sheen-effect w-full text-left group relative bg-white/70 dark:bg-slate-800/40 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-xl p-4 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:bg-white/95 dark:hover:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 active:scale-[0.99] shadow-sm hover:shadow-xl hover:shadow-blue-900/10 dark:hover:shadow-black/50"
        aria-label={`Transaction for ${transaction.description}, click to copy reference`}
    >
      <div className="flex items-start justify-between">
        
        {/* Left: Date & Info */}
        <div className="flex gap-4 items-start">
          <div className="flex flex-col items-center justify-center bg-slate-100/50 dark:bg-slate-900/50 rounded-lg w-12 h-12 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 shrink-0">
            <span className="text-[10px] font-bold uppercase tracking-wider leading-none mb-0.5">{month}</span>
            <span className="text-lg font-bold text-slate-700 dark:text-slate-200 leading-none">{day}</span>
          </div>
          
          <div className="flex flex-col min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 truncate pr-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {transaction.description}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 truncate font-mono">
              {copied ? <span className="text-emerald-500 dark:text-emerald-400 font-bold">Reference Copied ✓</span> : transaction.reference}
            </p>
            <div className="flex items-center gap-2 mt-2">
                <span className={`text-[10px] px-2 py-0.5 rounded font-medium border ${
                    transaction.type === TransactionType.RENT_OSKO 
                    ? 'bg-blue-100/50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/20' 
                    : 'bg-emerald-100/50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/20'
                }`}>
                    {transaction.type === TransactionType.RENT_OSKO ? 'Suncorp' : 'ANZ'}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-600">
                    {year}
                </span>
            </div>
          </div>
        </div>

        {/* Right: Amount */}
        <div className="text-right shrink-0">
          <div className={`font-mono font-medium text-base ${isDebit ? 'text-slate-800 dark:text-slate-200' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {isDebit ? '-' : '+'}
            {Math.abs(transaction.debit || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          {transaction.balance !== null && (
            <div className="text-[10px] text-slate-400 dark:text-slate-600 mt-1">
              Bal: {transaction.balance.toFixed(2)}
            </div>
          )}
        </div>
      </div>
    </button>
  );
};

export default TransactionCard;