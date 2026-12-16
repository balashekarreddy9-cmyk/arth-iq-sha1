import { StockData } from '../types/stock';

const CACHE_TTL_MS = 30 * 1000; // 30 seconds

export async function fetchStockData(tickerInput: string): Promise<StockData> {
  const cleanTicker = tickerInput.trim().toUpperCase();
  if (!cleanTicker) {
    throw new Error('Please enter a valid stock ticker symbol.');
  }

  const cacheKey = `arthiq_stock_api_${cleanTicker}`;
  const cached = localStorage.getItem(cacheKey);

  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
        return parsed.data;
      }
    } catch {
      // invalid cache
    }
  }

  // Call our internal serverless API route (/api/stock?ticker=...)
  const response = await fetch(`/api/stock?ticker=${encodeURIComponent(cleanTicker)}`, {
    headers: { 'Accept': 'application/json' }
  });

  if (!response.ok) {
    const errJson = await response.json().catch(() => ({}));
    throw new Error(errJson.error || `Server error: ${response.status} ${response.statusText}`);
  }

  const stockData: StockData = await response.json();

  localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), data: stockData }));
  return stockData;
}
