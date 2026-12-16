import React from 'react';
import { TrendingUp, TrendingDown, HelpCircle } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  isPositive?: boolean;
  beginnerTooltip?: string;
  isDarkMode: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  beginnerTooltip,
  isDarkMode
}) => {
  return (
    <div className={`p-6 rounded-3xl border transition-all duration-300 hover:scale-[1.01] ${
      isDarkMode 
        ? 'bg-slate-900/80 border-white/10 hover:border-indigo-500/40 shadow-xl' 
        : 'bg-white border-slate-200 shadow-lg'
    }`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">{title}</span>
        {beginnerTooltip && (
          <div className="group relative cursor-help">
            <HelpCircle className="w-4 h-4 text-indigo-400" />
            <div className="absolute bottom-full right-0 mb-2 w-56 p-3 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-300 shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
              {beginnerTooltip}
            </div>
          </div>
        )}
      </div>
      
      <div className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-white mb-2">
        {value}
      </div>

      <div className="flex items-center gap-1.5 text-xs font-mono">
        {isPositive ? (
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
        ) : (
          <TrendingDown className="w-3.5 h-3.5 text-rose-400" />
        )}
        <span className={isPositive ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
          {change}
        </span>
      </div>
    </div>
  );
};
