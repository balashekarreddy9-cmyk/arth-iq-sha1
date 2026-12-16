import React, { useState, useMemo } from 'react';
import { Building2, Search, BarChart3, GraduationCap, AlertCircle } from 'lucide-react';
import { INSTITUTIONAL_METRIC_CATEGORIES, type MetricDefinition } from './data/metrics';

const QUICK_TICKERS = ['VOO', 'QQQ', 'BTC'];

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function placeholderValue(metric: MetricDefinition, ticker: string): string {
  const seed = hashString(`${ticker}:${metric.id}`);
  const rand = (seed % 10000) / 10000;
  const name = metric.name.toLowerCase();

  if (name.includes('date')) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[seed % 12]} ${1 + (seed % 28)}, 2026`;
  }

  if (
    ['yield', 'margin', 'growth', 'payout', 'ownership', 'short float', 'fcf conversion', 'roe', 'roa', 'roic', 'return on'].some(
      (key) => name.includes(key)
    )
  ) {
    return `${(rand * 45 + 1).toFixed(1)}%`;
  }

  if (
    ['p/e', 'peg', 'p/s', 'p/b', 'p/fcf', 'ev/', 'ev/ebitda', 'ev/sales', 'ratio', 'turnover', 'beta', 'sharpe', 'coverage', 'days to cover', 'relative volume', 'debt-to'].some(
      (key) => name.includes(key)
    )
  ) {
    return `${(rand * 25 + 0.5).toFixed(2)}x`;
  }

  if (['volume', 'shares outstanding', 'short interest', 'float'].some((key) => name.includes(key))) {
    return `${(rand * 90 + 10).toFixed(1)}M`;
  }

  if (
    ['price', 'cap', 'value', 'cash', 'debt', 'revenue', 'profit', 'income', 'ebitda', 'flow', 'capex', 'capital', 'eps', 'dividend', 'equity'].some(
      (key) => name.includes(key)
    )
  ) {
    if (
      ['cap', 'enterprise value', 'cash', 'debt', 'revenue', 'profit', 'income', 'ebitda', 'flow', 'capex', 'capital', 'equity'].some(
        (key) => name.includes(key)
      )
    ) {
      return `$${(rand * 900 + 100).toFixed(1)}B`;
    }
    return `$${(rand * 500 + 10).toFixed(2)}`;
  }

  return (rand * 100).toFixed(2);
}

export function App() {
  const [metricMode, setMetricMode] = useState<'beginner' | 'pro'>('pro');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [ticker, setTicker] = useState('VOO');
  const [searchInput, setSearchInput] = useState('');

  const totalMetricCount = useMemo(
    () => INSTITUTIONAL_METRIC_CATEGORIES.reduce((acc, cat) => acc + cat.metrics.length, 0),
    []
  );

  const visibleCategories = useMemo(() => {
    return INSTITUTIONAL_METRIC_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    );
  }, [selectedCategory]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const next = searchInput.trim().toUpperCase();
    if (next) {
      setTicker(next);
      setSearchInput('');
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-cloud flex flex-col font-sans selection:bg-accent selection:text-[#041016]">
      {/* Compact sticky top nav */}
      <header className="app-header">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 h-full flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg border border-hairline bg-[#111827] text-cloud">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[15px] font-semibold leading-none tracking-tight text-cloud">ARTH-IQ</div>
              <div className="mt-1 text-[11px] leading-none text-muted">Institutional Financial Intelligence</div>
            </div>
          </div>

          <div
            className="inline-flex items-center gap-0.5 rounded-full border border-hairline bg-[#0B0F17] p-1"
            role="group"
            aria-label="Detail level"
          >
            <button
              type="button"
              onClick={() => setMetricMode('pro')}
              aria-pressed={metricMode === 'pro'}
              className="mode-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Pro Analyst</span>
            </button>
            <button
              type="button"
              onClick={() => setMetricMode('beginner')}
              aria-pressed={metricMode === 'beginner'}
              className="mode-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Beginner</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 sm:px-6 py-5 space-y-4">
        {/* Hero search strip */}
        <section className="hero-panel rounded-xl animate-fade-in">
          <div className="relative p-4 sm:p-5">
            <div className="mb-4 flex items-start gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-hairline bg-[#111827] text-cloud">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-semibold leading-tight tracking-tight text-cloud">Stock Metrics</h1>
                <p className="mt-0.5 text-[13px] text-silver">
                  Search any ticker to explore its{' '}
                  <span className="font-semibold text-cloud tabular-nums">{totalMetricCount}</span> key metrics.
                </p>
              </div>
            </div>

            <form onSubmit={handleSearch} className="flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value.toUpperCase())}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Search ticker (e.g., AAPL, MSFT, VOO)..."
                  aria-label="Search ticker"
                  className="search-input h-10 w-full rounded-lg pl-9 pr-3 font-mono text-sm uppercase tracking-wider placeholder:font-sans placeholder:normal-case placeholder:tracking-normal"
                />
              </div>
              <button
                type="submit"
                className="h-10 shrink-0 rounded-lg bg-[#00E5FF] px-5 text-sm font-semibold text-[#041016] transition-colors hover:bg-[#40ecff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                Search
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-muted">Quick picks:</span>
              <div className="flex flex-wrap items-center gap-2">
                {QUICK_TICKERS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setTicker(chip)}
                    aria-pressed={ticker === chip}
                    className="quick-pick rounded-full px-3 py-1 font-mono text-[11px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Active ticker */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted">Showing metrics for</span>
          <span className="inline-flex items-center rounded-md border border-hairline bg-surface px-2 py-1 font-mono text-xs font-semibold text-cloud tabular-nums">
            {ticker}
          </span>
        </div>

        {/* Sticky category filter bar */}
        <div className="filter-bar -mx-4 px-4 py-2.5 sm:-mx-6 sm:px-6">
          <div className="relative">
            <div className="pill-scroll flex items-center gap-2 overflow-x-auto pr-12">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                aria-pressed={selectedCategory === 'all'}
                className="filter-pill rounded-full px-3 py-1.5 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                All
                <span className="ml-1 tabular-nums opacity-70">{totalMetricCount}</span>
              </button>
              {INSTITUTIONAL_METRIC_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={selectedCategory === cat.id}
                  className="filter-pill rounded-full px-3 py-1.5 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  {metricMode === 'pro' ? cat.name : cat.plainEnglishName}
                  <span className="ml-1 tabular-nums opacity-70">{cat.metrics.length}</span>
                </button>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-canvas to-transparent" />
          </div>
        </div>

        {/* Category sections + 4-col grid */}
        <div className="space-y-8 pt-1">
          {visibleCategories.length === 0 ? (
            <div className="rounded-xl border border-hairline bg-surface p-12 text-center animate-fade-in">
              <AlertCircle className="mx-auto mb-3 h-12 w-12 text-muted" />
              <p className="text-sm font-semibold text-cloud">No metrics found</p>
              <p className="mt-1 text-xs text-muted">Try a different category.</p>
            </div>
          ) : (
            visibleCategories.map((category) => (
              <section key={category.id} className="animate-fade-in">
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  <h2 className="text-sm font-semibold tracking-tight text-cloud">
                    {metricMode === 'pro' ? category.name : category.plainEnglishName}
                  </h2>
                  <span className="rounded-full border border-hairline bg-surface px-2 py-0.5 text-[11px] font-medium text-silver tabular-nums">
                    {category.metrics.length} metrics
                  </span>
                </div>
                <p className="-mt-1 mb-4 text-xs text-muted">{category.description}</p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {category.metrics.map((metric: MetricDefinition) => (
                    <article key={metric.id} tabIndex={0} className="metric-card flex flex-col p-4">
                      <h3 className="text-[13px] font-medium leading-snug text-silver">{metric.name}</h3>
                      <div className="mt-2 font-mono text-[26px] font-semibold leading-none tracking-tight text-cloud tabular-nums">
                        {placeholderValue(metric, ticker)}
                      </div>

                      {metric.idealRange && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className="badge-good inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium leading-none">
                            Good {metric.idealRange.good}
                          </span>
                          <span className="badge-avg inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium leading-none">
                            Avg {metric.idealRange.average}
                          </span>
                          <span className="badge-weak inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium leading-none">
                            Weak {metric.idealRange.weak}
                          </span>
                        </div>
                      )}

                      <div className="mt-auto pt-3">
                        <div className="border-t border-[#151C2A] pt-3">
                          {metricMode === 'pro' ? (
                            <p className="font-mono text-[11px] leading-relaxed text-silver">
                              {metric.formula ?? 'No formula available.'}
                            </p>
                          ) : (
                            <p className="text-xs leading-relaxed text-muted">
                              {metric.beginnerDescription}
                            </p>
                          )}

                          {metricMode === 'beginner' && metric.analogy && (
                            <div className="analogy-wrap">
                              <div className="mt-3 rounded-lg border border-hairline bg-[#0A0E16] p-2.5">
                                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-widest text-silver">
                                  Everyday Analogy
                                </span>
                                <p className="text-xs leading-relaxed text-silver">{metric.analogy}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-hairline/80">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-4 py-6 text-[11px] text-muted sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <Building2 className="h-3.5 w-3.5 text-silver" />
            <span className="font-semibold text-silver">ARTH-IQ</span>
            <span>· Institutional Financial Intelligence</span>
          </div>
          <p>Educational reference only. Not investment advice.</p>
          <p className="font-mono tabular-nums">v1.0</p>
        </div>
      </footer>
    </div>
  );
}
