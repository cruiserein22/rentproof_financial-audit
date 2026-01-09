import React, { useState, useMemo, useEffect } from 'react';
import { 
  getRentTransactions, 
  getGeneralTransactions, 
  getAllTransactions 
} from './services/data';
import { Transaction } from './types';
import TransactionCard from './components/TransactionCard';
import StatsSummary from './components/StatsSummary';
import ChartSection from './components/ChartSection';
import EvidenceView from './components/EvidenceView';
import ProofStamp from './components/ProofStamp';
import { 
  LayoutDashboard, 
  FileText, 
  Search, 
  Filter,
  Sun,
  Moon
} from './components/Icons';

function App() {
  const [view, setView] = useState<'dashboard' | 'evidence'>('dashboard');
  const [activeTab, setActiveTab] = useState<'all' | 'rent' | 'general'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('theme') as 'light' | 'dark' || 'light';
    }
    return 'light';
  });

  // Apply Theme to HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Load Data
  const allData = useMemo(() => getAllTransactions(), []);
  const rentData = useMemo(() => getRentTransactions(), []);
  const generalData = useMemo(() => getGeneralTransactions(), []);

  // Filter Logic
  const filteredTransactions = useMemo(() => {
    let data: Transaction[] = [];
    
    // 1. Source Filter
    switch (activeTab) {
      case 'rent': data = rentData; break;
      case 'general': data = generalData; break;
      default: data = allData;
    }

    // 2. Text Search
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      data = data.filter(t => 
        t.description.toLowerCase().includes(lower) || 
        t.reference.toLowerCase().includes(lower) ||
        t.debit.toString().includes(lower)
      );
    }

    // Sort Descending Date
    return data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [activeTab, searchTerm, allData, rentData, generalData]);


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 pb-24 md:pb-10 font-sans selection:bg-blue-500/30 overflow-x-hidden antialiased transition-colors duration-300">
      
      {/* --- Header Section --- */}
      <header className="relative z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-6 py-8 relative">
            <div className="flex flex-col md:flex-row md:items-start justify-between relative z-10">
                <div className="max-w-3xl">
                    <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 dark:text-white leading-tight tracking-tight">
                        Total Rent Cruise Has <br className="hidden md:inline" />
                        <span className="text-blue-600 dark:text-blue-400 font-bold italic mr-1">Actually</span> Paid
                    </h1>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-medium italic">
                        (all the dates and reference digits are there for you to cross reference)
                    </p>
                </div>
                
                {/* Dashboard Tools */}
                {view === 'dashboard' && (
                    <div className="mt-6 md:mt-0 flex items-center gap-3">
                         {/* Theme Toggle */}
                         <button
                            onClick={toggleTheme}
                            className="sheen-effect p-2 rounded-lg border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-500 transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        <button 
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className={`sheen-effect p-2 rounded-lg border transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95 ${
                                isFilterOpen 
                                ? 'bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/50 text-blue-600 dark:text-blue-400' 
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-500'
                            }`}
                            aria-label="Toggle Filters"
                        >
                            <Filter size={18} />
                        </button>
                    </div>
                )}
            </div>

            {/* STAMP - Positioned cleanly below title */}
            {view === 'dashboard' && (
                <ProofStamp onClick={() => setView('evidence')} />
            )}

            {/* Expandable Search Area */}
            {view === 'dashboard' && (
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isFilterOpen ? 'max-h-24 opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                    <div className="relative group max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
                        <input 
                            type="text" 
                            placeholder="Search description, reference, or amount..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-200 text-sm rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                        />
                    </div>
                </div>
            )}
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        
        {view === 'evidence' ? (
            <EvidenceView 
                rentData={rentData} 
                generalData={generalData} 
                onBack={() => setView('dashboard')} 
            />
        ) : (
            <div className="animate-fade-in space-y-8">
                
                {/* Interactive Stats Dashboard */}
                <StatsSummary 
                    transactions={filteredTransactions} 
                    activeFilter={activeTab}
                    onFilterChange={setActiveTab}
                />

                {/* Chart */}
                <div className="will-change-transform transform transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl">
                    <ChartSection transactions={filteredTransactions} />
                </div>

                {/* Transaction List */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-slate-800 dark:text-slate-200 font-semibold text-lg flex items-center gap-3">
                            Transaction History
                            <span className="text-xs font-mono text-slate-600 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                                {filteredTransactions.length}
                            </span>
                        </h2>
                    </div>

                    <div className="space-y-2">
                        {filteredTransactions.length > 0 ? (
                            filteredTransactions.map((t, idx) => (
                                <div key={t.id} className="animate-slide-up" style={{ animationDelay: `${Math.min(idx * 0.03, 0.3)}s` }}>
                                    <TransactionCard transaction={t} />
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-24 text-slate-500 border border-slate-200 dark:border-slate-800 border-dashed rounded-xl bg-slate-50 dark:bg-slate-900/20">
                                <p>No matching records found.</p>
                                <button 
                                    onClick={() => {setSearchTerm(''); setActiveTab('all');}}
                                    className="mt-3 text-blue-500 dark:text-blue-400 text-sm hover:underline"
                                >
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        )}
      </main>

      {/* --- Mobile Bottom Navigation --- */}
      {view === 'dashboard' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 z-50 md:hidden animate-slide-up">
            <div className="flex justify-around items-center px-6 pb-2">
                <button 
                    onClick={() => setActiveTab('all')}
                    className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeTab === 'all' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-500'}`}
                >
                    <LayoutDashboard size={20} strokeWidth={activeTab === 'all' ? 2.5 : 2} />
                    <span className="text-[10px] mt-1 font-medium">Overview</span>
                </button>
                <button 
                    onClick={() => setActiveTab('rent')}
                    className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeTab === 'rent' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-500'}`}
                >
                    <FileText size={20} strokeWidth={activeTab === 'rent' ? 2.5 : 2} />
                    <span className="text-[10px] mt-1 font-medium">Suncorp</span>
                </button>
                <button 
                    onClick={() => setActiveTab('general')}
                    className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeTab === 'general' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-500'}`}
                >
                    <FileText size={20} strokeWidth={activeTab === 'general' ? 2.5 : 2} />
                    <span className="text-[10px] mt-1 font-medium">ANZ</span>
                </button>
            </div>
        </div>
      )}
    </div>
  );
}

export default App;