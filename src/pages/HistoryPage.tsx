import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCalculationHistory, clearHistory } from '@/utils/storage';
import type { CalculationHistory } from '@/types/tax';
import { formatNaira } from '@/utils/taxCalculations';


// Icons
// Icons
// Icons

type FilterType = 'All' | 'PAYE' | 'VAT' | 'CIT' | 'CGT' | 'WHT';

export default function HistoryPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  useEffect(() => {
    setHistory(getCalculationHistory());
  }, []);

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      clearHistory();
      setHistory([]);
    }
  };

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.result.profile.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.result.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      new Date(item.timestamp).toLocaleDateString().includes(searchQuery);

    if (activeFilter === 'All') return matchesSearch;

    const result = item.result;

    if (activeFilter === 'PAYE') return matchesSearch && (result.profile === 'employee' || result.profile === 'self-employed');
    if (activeFilter === 'CIT') return matchesSearch && (result.profile === 'small-business' || result.profile === 'corporation');
    if (activeFilter === 'VAT') return matchesSearch && !!result.vat;
    if (activeFilter === 'CGT') return matchesSearch && !!result.cgt;
    if (activeFilter === 'WHT') return matchesSearch && !!(result.wht && result.wht.length > 0);

    return matchesSearch;
  });

  // Grouping logic
  const groupedHistory: Record<string, CalculationHistory[]> = {
    'Today': [],
    'Yesterday': [],
    'Last Week': [],
    'Older': []
  };

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const yesterdayStart = todayStart - 86400000;
  const lastWeekStart = todayStart - (86400000 * 7);

  filteredHistory.forEach(item => {
    const itemDate = item.timestamp;
    if (itemDate >= todayStart) {
      groupedHistory['Today'].push(item);
    } else if (itemDate >= yesterdayStart) {
      groupedHistory['Yesterday'].push(item);
    } else if (itemDate >= lastWeekStart) {
      groupedHistory['Last Week'].push(item);
    } else {
      groupedHistory['Older'].push(item);
    }
  });

  const getIconForProfile = (profile: string) => {
    // Return appropriate icon logic or Material Symbol name
    switch (profile) {
      case 'employee': return 'person';
      case 'self-employed': return 'person_apron';
      case 'small-business': return 'storefront';
      case 'corporation': return 'business_center';
      default: return 'calculate';
    }
  };

  const getColorForProfile = (profile: string) => {
    switch (profile) {
      case 'employee': return 'text-primary bg-green-100 dark:bg-green-900/30';
      case 'self-employed': return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30';
      case 'small-business': return 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30';
      case 'corporation': return 'text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTitleForProfile = (item: CalculationHistory) => {
    // Try to determine main tax type
    if (item.result.cit) return 'Company Income Tax';
    if (item.result.vat && !item.result.cit) return 'Value Added Tax (VAT)';
    return 'Personal Income Tax (PAYE)';
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased min-h-screen flex flex-col">
      <div className="relative flex-1 w-full max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark overflow-x-hidden pb-32">

        {/* Header */}
        <div className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
          <div className="flex flex-col gap-2 p-4 pb-2">
            <div className="flex items-center h-10 justify-end">
              <button
                onClick={handleClearHistory}
                className="flex items-center justify-end group active:scale-95 transition-transform"
              >
                <span className="text-primary text-base font-semibold leading-normal tracking-[0.015em] shrink-0">Clear</span>
              </button>
            </div>
            <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-bold leading-tight">History</h1>
          </div>

          {/* Search */}
          <div className="px-4 pb-3">
            <label className="flex flex-col w-full">
              <div className="relative flex w-full items-center rounded-xl h-10 bg-gray-200/50 dark:bg-card overflow-hidden transition-all focus-within:ring-2 focus-within:ring-primary/50">
                <div className="absolute left-3 text-gray-500 dark:text-gray-400 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">search</span>
                </div>
                <input
                  className="w-full h-full bg-transparent border-none text-slate-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 pl-10 pr-4 text-[17px] font-normal focus:ring-0"
                  placeholder="Search tax type or date"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </label>
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 px-4 pb-4 overflow-x-auto no-scrollbar items-center">
            {['All', 'PAYE', 'VAT', 'CIT'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter as FilterType)}
                className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 active:scale-95 transition-transform border ${activeFilter === filter
                  ? 'bg-primary border-primary text-white shadow-sm'
                  : 'bg-white dark:bg-card border-gray-200 dark:border-gray-700 text-slate-700 dark:text-white'
                  }`}
              >
                <span className="text-sm font-medium leading-normal">{filter}</span>
              </button>
            ))}
          </div>
        </div>

        {/* History List */}
        <div className="flex-1 flex flex-col px-4 pt-2 space-y-6">
          {Object.entries(groupedHistory).map(([label, items]) => (
            items.length > 0 && (
              <div key={label}>
                <h3 className="text-slate-500 dark:text-secondary-text-dark text-xs font-semibold uppercase tracking-wider mb-3 ml-1">{label}</h3>
                <div className="flex flex-col gap-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => navigate('/results', { state: item.result })}
                      className="group flex flex-col bg-white dark:bg-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-transparent active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`flex items-center justify-center rounded-lg h-10 w-10 shrink-0 ${getColorForProfile(item.result.profile)}`}>
                            <span className="material-symbols-outlined text-[24px]">{getIconForProfile(item.result.profile)}</span>
                          </div>
                          <div className="flex flex-col">
                            <p className="text-slate-900 dark:text-white text-base font-semibold leading-tight capitalize">
                              {getTitleForProfile(item)}
                            </p>
                            <p className="text-slate-500 dark:text-secondary-text-dark text-xs mt-0.5">
                              {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {item.result.state}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end items-end border-t border-gray-100 dark:border-gray-700/50 pt-3 mt-1">
                        <div className="flex flex-col items-end">
                          <span className="text-xs text-slate-500 dark:text-secondary-text-dark mb-0.5">Tax Payable</span>
                          <p className="text-primary text-xl font-bold leading-none tracking-tight">
                            {formatNaira(item.result.totalTaxLiability)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ))}

          {history.length === 0 && (
            <div className="flex flex-col items-center justify-center pt-20 px-4 text-center">
              <div className="w-16 h-16 bg-gray-100 dark:bg-card rounded-full flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-gray-400 text-3xl">history</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No history yet</h3>
              <p className="text-slate-500 dark:text-gray-400">Calculations you save will appear here.</p>
            </div>
          )}
        </div>

      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-border pb-safe pt-2 px-2 flex justify-between items-center z-20">
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/home')}>
          <span className="material-symbols-outlined text-[24px]">home</span>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/calculator')}>
          <span className="material-symbols-outlined text-[24px]">calculate</span>
          <span className="text-[10px] font-medium">Tax</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-primary transition-colors" onClick={() => { }}>
          <span className="material-symbols-outlined text-[24px] fill-1">history</span>
          <span className="text-[10px] font-bold">History</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/reminders')}>
          <span className="material-symbols-outlined text-[24px]">notifications</span>
          <span className="text-[10px] font-medium">Reminders</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/education')}>
          <span className="material-symbols-outlined text-[24px]">school</span>
          <span className="text-[10px] font-medium">Resources</span>
        </button>
      </nav>
    </div>
  );
}
