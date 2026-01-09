import React from 'react';
import { Transaction } from '../types';
import { ArrowLeft, FileText, Calendar, DollarSign } from './Icons';

interface Props {
  rentData: Transaction[];
  generalData: Transaction[];
  onBack: () => void;
}

const TableCard = ({ title, data, colorClass, total, headerBg }: { title: string, data: Transaction[], colorClass: string, total: number, headerBg: string }) => (
  <div className="bg-white/70 dark:bg-surface/60 backdrop-blur-xl border border-slate-200 dark:border-slate-700/50 rounded-2xl overflow-hidden flex flex-col h-full shadow-lg dark:shadow-2xl animate-slide-up transition-colors duration-300 ring-1 ring-black/5 dark:ring-white/5">
    {/* Header */}
    <div className={`p-4 border-b border-slate-200 dark:border-slate-700/50 ${headerBg} flex justify-between items-center`}>
      <h3 className={`font-bold text-lg ${colorClass}`}>{title}</h3>
      <div className="text-xs bg-white/50 dark:bg-slate-900/50 px-3 py-1 rounded-full text-slate-600 dark:text-slate-300 font-mono border border-slate-200 dark:border-slate-700">
        {data.length} records
      </div>
    </div>

    {/* Comprehensive HTML Table */}
    <div className="flex-1 overflow-auto max-h-[600px] relative">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50/90 dark:bg-slate-900/90 sticky top-0 z-10 backdrop-blur-sm shadow-sm">
          <tr>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Date</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Ref</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Desc</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right border-b border-slate-200 dark:border-slate-700">Debit</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {data.map((t, i) => (
            <tr 
              key={t.id} 
              className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
            >
              <td className="px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300 font-mono whitespace-nowrap">{t.date}</td>
              <td className="px-4 py-2.5 text-xs text-slate-500 dark:text-slate-400 max-w-[120px] truncate" title={t.reference}>{t.reference}</td>
              <td className="px-4 py-2.5 text-xs text-slate-500 dark:text-slate-400 max-w-[150px] truncate" title={t.description}>{t.description}</td>
              <td className="px-4 py-2.5 text-xs text-right font-mono font-medium text-slate-700 dark:text-slate-200">
                ${t.debit.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Footer Total */}
    <div className="p-4 bg-slate-50/80 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-700 mt-auto backdrop-blur-sm">
      <div className="flex justify-between items-end">
        <div>
           <p className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold">Subtotal</p>
           <p className="text-slate-400 text-[10px] mt-0.5">Confirmed Bank Data</p>
        </div>
        <div className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
          ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </div>
      </div>
    </div>
  </div>
);

const EvidenceView: React.FC<Props> = ({ rentData, generalData, onBack }) => {
  const rentTotal = rentData.reduce((acc, t) => acc + t.debit, 0);
  const generalTotal = generalData.reduce((acc, t) => acc + t.debit, 0);
  const grandTotal = rentTotal + generalTotal;

  return (
    <div className="animate-fade-in pb-20 md:pb-0">
      {/* Header Action */}
      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={onBack}
          className="sheen-effect group flex items-center justify-center w-10 h-10 rounded-full bg-white/80 dark:bg-surface/80 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all backdrop-blur-sm"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Raw Data Evidence</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Plain format tables for cross-referencing statements.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
        <TableCard 
          title="Rent Paid From Suncorp Account" 
          data={rentData} 
          colorClass="text-blue-600 dark:text-blue-400"
          headerBg="bg-blue-50/50 dark:bg-blue-900/10"
          total={rentTotal}
        />
        <TableCard 
          title="Rent Paid From ANZ Account" 
          data={generalData} 
          colorClass="text-indigo-600 dark:text-indigo-400"
          headerBg="bg-indigo-50/50 dark:bg-indigo-900/10"
          total={generalTotal}
        />
      </div>

      {/* Grand Total Footer */}
      <div className="sheen-effect mt-6 bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-500/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 animate-slide-up backdrop-blur-md" style={{ animationDelay: '0.2s' }}>
         <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                <DollarSign size={24} />
            </div>
            <div>
                <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-100">Verified Grand Total</h3>
                <p className="text-sm text-emerald-600 dark:text-emerald-400/80">Sum of all rent and general transactions listed above.</p>
            </div>
         </div>
         <div className="text-4xl md:text-5xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums tracking-tighter drop-shadow-sm">
            ${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
         </div>
      </div>
    </div>
  );
};

export default EvidenceView;