export interface StockData {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  marketCap: string;
  peRatio: number;
  eps: number;
  dividendYield: number;
  high52: number;
  low52: number;
  volume: string;
  avgVolume: string;
  beta: number;
  lastUpdated: string;
  bullThesis: string[];
  bearThesis: string[];
  riskFlags: string[];
  balanceSheet: FinancialTable;
  incomeStatement: FinancialTable;
  cashFlow: FinancialTable;
}

export interface FinancialTable {
  years: string[];
  rows: {
    label: string;
    values: string[];
  }[];
}
