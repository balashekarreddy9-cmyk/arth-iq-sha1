import React, { useState, useMemo } from 'react';
import { 
  Building2, TrendingUp, DollarSign, PieChart, ShieldCheck, 
  Layers, Search, BookOpen, GraduationCap, BarChart3, HelpCircle, 
  ExternalLink, ArrowUpRight, ArrowDownRight, RefreshCw, AlertCircle
} from 'lucide-react';
import { INSTITUTIONAL_METRIC_CATEGORIES, type MetricDefinition } from './data/metrics';

export function App() {
  // SET INSTITUTIONAL TERMINAL AS THE DEFAULT LANDING TAB PER REDDY'S INSTRUCTION
  const [activeTab, setActiveTab] = useState<'calculator' | 'terminal'>('terminal');
  const [metricMode, setMetricMode] = useState<'beginner' | 'pro'>('beginner');
  const [terminalSearch, setTerminalSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Existing calculator state...
  const [ticker, setTicker] = useState('AAPL');
  const [loading, setLoading] = useState(false);

  // Filter metrics for terminal
  const filteredCategories = useMemo(() => {
    return INSTITUTIONAL_METRIC_CATEGORIES.map(cat => {
      const filteredMetrics = cat.metrics.filter(m => {
        const matchesSearch = 
          m.name.toLowerCase().includes(terminalSearch.toLowerCase()) ||
          m.id.toLowerCase().includes(terminalSearch.toLowerCase()) ||
          m.beginnerDescription.toLowerCase().includes(terminalSearch.toLowerCase()) ||
          m.proDefinition.toLowerCase().includes(terminalSearch.toLowerCase());
        
        const matchesCategory = selectedCategory === 'all' || cat.id === selectedCategory;
        return matchesSearch && matchesCategory;
      });
      return { ...cat, metrics: filteredMetrics };
    }).filter(cat => cat.metrics.length > 0);
  }, [terminalSearch, selectedCategory]);

  const totalFilteredCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.metrics.length, 0);
  }, [filteredCategories]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Navigation Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Building2 className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                ARTH-IQ
              </h1>
              <p className="text-xs text-slate-400">Institutional Financial Intelligence</p>
            </div>
          </div>

          <nav className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('terminal')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 ${
                activeTab === 'terminal'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>🏛️ Institutional Terminal (60+ Metrics)</span>
            </button>

            <button
              onClick={() => setActiveTab('calculator')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 ${
                activeTab === 'calculator'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Valuation Calculator</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: VALUATION CALCULATOR */}
        {activeTab === 'calculator' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-xl font-semibold text-slate-100 mb-2">Stock Valuation & DCF Engine</h2>
              <p className="text-slate-400 text-sm mb-4">Enter a ticker symbol to analyze financial health, valuation ratios, and projected returns.</p>
              
              <div className="flex gap-3">
                <input
                  type="text"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value.toUpperCase())}
                  placeholder="e.g., AAPL, MSFT, GOOGL"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-cyan-500 uppercase font-mono tracking-wider"
                />
                <button
                  onClick={() => {
                    setLoading(true);
                    setTimeout(() => setLoading(false), 600);
                  }}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-2.5 rounded-xl transition-all shadow-lg shadow-cyan-500/20"
                >
                  {loading ? 'Analyzing...' : 'Analyze Ticker'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INSTITUTIONAL TERMINAL (60+ METRICS) */}
        {activeTab === 'terminal' && (
          <div className="space-y-6">
            {/* REDDY'S VERIFIED INSTITUTIONAL BANNER */}
            <div className="bg-gradient-to-r from-cyan-950/80 via-blue-950/60 to-slate-900 border border-cyan-500/40 rounded-2xl p-6 shadow-2xl flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-cyan-500/20 border border-cyan-500/40 rounded-xl text-cyan-400">
                  <Building2 className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-1">
                    🟢 ACTIVE LANDING VIEW • 60+ INSTITUTIONAL METRICS
                  </div>
                  <h2 className="text-2xl font-bold text-slate-100">
                    Institutional Terminal & Metric Dictionary
                  </h2>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Live professional reference featuring valuation, profitability, leverage, cash flow, and solvency metrics for equity research.
                  </p>
                </div>
              </div>
            </div>

            {/* Terminal Header & Mode Toggle */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-slate-100">
                  Metric Reference & Glossary
                </h3>
                <p className="text-slate-400 text-sm mt-1">
                  Comprehensive reference guide for all {totalFilteredCount}+ financial metrics used by hedge funds and equity research analysts.
                </p>
              </div>

              {/* Beginner vs Pro Toggle */}
              <div className="flex items-center bg-slate-950 p-1.5 rounded-xl border border-slate-800 self-start md:self-auto">
                <button
                  onClick={() => setMetricMode('beginner')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    metricMode === 'beginner'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>🟢 Beginner Mode</span>
                </button>
                <button
                  onClick={() => setMetricMode('pro')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    metricMode === 'pro'
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>📊 Pro Analyst Mode</span>
                </button>
              </div>
            </div>

            {/* Search & Category Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search Bar */}
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={terminalSearch}
                  onChange={(e) => setTerminalSearch(e.target.value)}
                  placeholder="Search 60+ metrics (e.g., ROIC, EV/EBITDA)..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 placeholder-slate-500"
                />
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-thin">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  All Categories
                </button>
                {INSTITUTIONAL_METRIC_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                        : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Categories & Metric Cards Grid */}
            <div className="space-y-8">
              {filteredCategories.length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
                  <AlertCircle className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-slate-200">No metrics found</h3>
                  <p className="text-sm text-slate-400 mt-1">Try adjusting your search query or category filter.</p>
                </div>
              ) : (
                filteredCategories.map(category => (
                  <div key={category.id} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 shadow-lg">
                    <div className="border-b border-slate-800 pb-4 mb-6 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                          <span>{category.name}</span>
                          <span className="text-xs font-normal px-2.5 py-0.5 rounded-full bg-slate-800 text-cyan-400 border border-slate-700">
                            {category.metrics.length} metrics
                          </span>
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">{category.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {category.metrics.map((metric: MetricDefinition) => (
                        <div 
                          key={metric.id}
                          className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-5 transition-all flex flex-col justify-between shadow-sm hover:shadow-md"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                                {metric.id}
                              </span>
                            </div>

                            <h4 className="text-sm font-semibold text-slate-200 mb-2">{metric.name}</h4>

                            {metricMode === 'beginner' ? (
                              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                                {metric.beginnerDescription || 'No beginner description available.'}
                              </p>
                            ) : (
                              <div className="space-y-2 mb-4">
                                <p className="text-xs text-slate-300 leading-relaxed font-mono bg-slate-950 p-2 rounded border border-slate-800/80">
                                  {metric.proDefinition}
                                </p>
                                {metric.formula && (
                                  <div className="text-[11px] text-cyan-400/90 font-mono">
                                    Formula: {metric.formula}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          <div className="border-t border-slate-800/80 pt-3 mt-auto flex items-center justify-between text-[11px]">
                            <span className="text-slate-500">Importance:</span>
                            <span className="font-medium text-slate-300">{metric.importance}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
