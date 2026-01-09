import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Transaction } from '../types';

interface Props {
  transactions: Transaction[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 rounded-lg shadow-xl">
        <p className="text-slate-500 dark:text-slate-300 text-xs mb-1">{label}</p>
        <p className="text-slate-900 dark:text-white font-bold">
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

const ChartSection: React.FC<Props> = ({ transactions }) => {
  
  const data = useMemo(() => {
    interface GroupedData {
      key: string;
      label: string;
      amount: number;
      sortVal: number;
    }

    // Group by Month-Year
    const grouped = transactions.reduce((acc, t) => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const label = date.toLocaleString('default', { month: 'short', year: '2-digit' });
      
      if (!acc[key]) {
        acc[key] = { key, label, amount: 0, sortVal: date.getTime() };
      }
      acc[key].amount += (t.debit || 0);
      return acc;
    }, {} as Record<string, GroupedData>);

    return Object.values(grouped)
        .sort((a: GroupedData, b: GroupedData) => a.sortVal - b.sortVal)
        .map(({ label, amount }) => ({ label, amount }));

  }, [transactions]);

  if (data.length === 0) return null;

  return (
    <div className="w-full h-64 bg-white/50 dark:bg-surface/30 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-4 mb-6 transition-colors duration-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300">Monthly Spending Trend</h3>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
          <XAxis 
            dataKey="label" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 10 }} 
            dy={10}
            interval={'preserveStartEnd'}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(120,120,120,0.1)' }} />
          <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#3b82f6' : '#94a3b8'} className="dark:fill-[#475569] dark:last:fill-[#3b82f6]" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartSection;