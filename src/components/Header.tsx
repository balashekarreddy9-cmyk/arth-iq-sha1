import React, { useState } from 'react';
import { Search, Sun, Moon, Sparkles, RefreshCw, ChevronRight } from 'lucide-react';

interface HeaderProps {
  onSearch: (ticker: string) => void;
  currentTicker: string;
  isBeginnerMode: boolean;
  setIsBeginnerMode: (val: boolean) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  onRefresh: () => void;
  lastUpdated: string;
}

const QUICK_CHIPS = ['GOOGL', 'AAPL', 'MSFT', 'NVDA', 'TSLA', 'AMZN', 'META'];

export const Header: React.FC<HeaderProps> = ({
  onSearch,
  currentTicker,
  isBeginnerMode,
  setIsBeginnerMode,
  isDarkMode,
  setIsDarkMode,
  onRefresh,
  lastUpdated
}) => {
  const [inputVal, setInputVal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onSearch(inputVal);
      setInputVal('');
    }
  };

  return (
    <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
                  ArthIQ
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
                  v1.0 MVP
                </span>
              </div>
              <p className="text-xs text-slate-400">Wealth Intelligence — See the true value behind every ticker.</p>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSubmit} className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Search ticker (e.g. GOOGL, AAPL, MSFT)..."
              className="w-full pl-10 pr-12 py-2.5 bg-slate-900/90 border border-slate-700/60 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all font-mono"
            />
            <button
              type="submit"
              className="absolute inset-y-1.5 right-1.5 px-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1"
            >
              <span>Go</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </form>

          {/* Toggles & Actions */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            
            {/* Beginner / Pro Mode Toggle */}
            <button
              onClick={() => setIsBeginnerMode(!isBeginnerMode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 border ${
                isBeginnerMode
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
              }`}
            >
              <span>{isBeginnerMode ? '🌱 Beginner Mode' : '📊 Pro Analyst'}</span>
            </button>

            {/* Day / Night Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label="Toggle Theme"
              className="p-2 rounded-xl bg-slate-900 border border-slate-700/60 text-slate-300 hover:text-white transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>

            {/* Force Refresh */}
            <button
              onClick={onRefresh}
              title="Force Refresh Live Data"
              className="p-2 rounded-xl bg-slate-900 border border-slate-700/60 text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono"
            >
              <RefreshCw className="w-3.5 h-3.5 text-emerald-400 animate-spin-hover" />
              <span className="hidden sm:inline">{lastUpdated}</span>
            </button>
          </div>
        </div>

        {/* Quick Ticker Chips */}
        <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs text-slate-500 font-mono whitespace-nowrap">Quick Tickers:</span>
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              onClick={() => onSearch(chip)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all border ${
                currentTicker === chip
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                  : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800/80'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
