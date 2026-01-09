import React from 'react';
import { Transaction } from '../types';
import { DollarSign, Building, CreditCard } from './Icons';

interface Props {
  transactions: Transaction[];
  activeFilter: 'all' | 'rent' | 'general';
  onFilterChange: (filter: 'all' | 'rent' | 'general') => void;
}

const StatsSummary: React.FC<Props> = ({ transactions, activeFilter, onFilterChange }) => {
  const totalDebit = transactions.reduce((acc, t) => acc + (t.debit || 0), 0);
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Primary Total Card - Acts as Reset/All */}
      <button 
        onClick={() => onFilterChange('all')}
        className={`sheen-effect relative w-full text-left overflow-hidden rounded-xl border transition-all duration-300 md:col-span-1 group outline-none focus:ring-2 focus:ring-blue-500/50 backdrop-blur-md hover:scale-[1.03] hover:shadow-2xl hover:shadow-blue-500/10 ${
            activeFilter === 'all' 
            ? 'bg-slate-800/90 dark:bg-slate-800/90 border-blue-500/50 shadow-lg shadow-blue-900/10' 
            : 'bg-white/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
        }`}
      >
        <div className="p-6 h-full flex flex-col justify-between relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg ${activeFilter === 'all' ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                <DollarSign size={20} />
            </div>
            <span className={`text-xs font-bold uppercase tracking-wider ${activeFilter === 'all' ? 'text-blue-200' : 'text-slate-500 dark:text-slate-500'}`}>
                Consolidated Total
            </span>
          </div>
          
          <div className="mt-2">
              <h2 className={`text-4xl font-semibold tracking-tight flex items-baseline gap-1 ${activeFilter === 'all' ? 'text-white' : 'text-slate-900 dark:text-slate-300'}`}>
                <span className="text-2xl opacity-60 font-normal">$</span>
                {totalDebit.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </h2>
              <p className={`text-xs mt-2 font-medium ${activeFilter === 'all' ? 'text-blue-300/80' : 'text-slate-500'} transition-colors`}>
                {activeFilter === 'all' ? 'Displaying all accounts' : 'Tap to view all accounts'}
              </p>
          </div>
        </div>
        
        {/* Subtle active indicator */}
        {activeFilter === 'all' && (
             <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-80" />
        )}
      </button>

      {/* Account Filters */}
      <div className="grid grid-cols-2 gap-4 md:col-span-2">
        {/* Suncorp Button (was ANZ) */}
        <button 
            onClick={() => onFilterChange('rent')}
            className={`sheen-effect relative rounded-xl border p-6 flex flex-col justify-between transition-all duration-300 text-left group outline-none focus:ring-2 focus:ring-blue-500/50 backdrop-blur-md hover:scale-[1.03] hover:shadow-xl hover:shadow-blue-500/10 ${
                activeFilter === 'rent' 
                ? 'bg-slate-800/90 dark:bg-slate-800/90 border-blue-400/50 shadow-md' 
                : 'bg-white/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
        >
            <div className={`flex items-center gap-2 mb-4 ${activeFilter === 'rent' ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-400'}`}>
                <Building size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">Suncorp Account</span>
            </div>
            
            <div>
                 <div className={`text-xs mb-1 font-medium ${activeFilter === 'rent' ? 'text-blue-200' : 'text-slate-500'}`}>
                    Source Filter
                </div>
                <div className={`text-lg font-semibold transition-colors ${activeFilter === 'rent' ? 'text-white' : 'text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200 group-hover:text-slate-900'}`}>
                    Show Suncorp Data
                </div>
            </div>
             {activeFilter === 'rent' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500 opacity-60" />}
        </button>

        {/* ANZ Button (was Suncorp) */}
        <button 
            onClick={() => onFilterChange('general')}
            className={`sheen-effect relative rounded-xl border p-6 flex flex-col justify-between transition-all duration-300 text-left group outline-none focus:ring-2 focus:ring-emerald-500/50 backdrop-blur-md hover:scale-[1.03] hover:shadow-xl hover:shadow-emerald-500/10 ${
                activeFilter === 'general' 
                ? 'bg-slate-800/90 dark:bg-slate-800/90 border-emerald-400/50 shadow-md' 
                : 'bg-white/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
        >
            <div className={`flex items-center gap-2 mb-4 ${activeFilter === 'general' ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-400'}`}>
                <CreditCard size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">ANZ Account</span>
            </div>
            
             <div>
                 <div className={`text-xs mb-1 font-medium ${activeFilter === 'general' ? 'text-emerald-200' : 'text-slate-500'}`}>
                    Source Filter
                </div>
                <div className={`text-lg font-semibold transition-colors ${activeFilter === 'general' ? 'text-white' : 'text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200 group-hover:text-slate-900'}`}>
                    Show ANZ Data
                </div>
            </div>
             {activeFilter === 'general' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 opacity-60" />}
        </button>
      </div>
    </div>
  );
};

export default StatsSummary;