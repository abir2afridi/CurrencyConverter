import { API_BASE_URL } from '../constants';
import { ExchangeRateResponse, HistoricalRateResponse, ChartDataPoint } from '../types';

/**
 * Fetches the current exchange rate between two currencies.
 * Uses open.er-api.com to support a wide range of global currencies.
 */
export const fetchExchangeRate = async (base: string, target: string, amount: number = 1): Promise<number> => {
  if (base === target) return 1;
  
  try {
    // open.er-api.com supports standard ISO codes and updates daily
    const response = await fetch(`https://open.er-api.com/v6/latest/${base}`);
    if (!response.ok) {
      throw new Error('Failed to fetch rates');
    }
    const data = await response.json();
    return data.rates[target];
  } catch (error) {
    console.error("Error fetching exchange rate:", error);
    throw error;
  }
};

/**
 * Fetches historical data for the last 30 days for charting.
 * Note: This uses Frankfurter which supports a smaller subset of currencies.
 * Returns an empty array if data is unavailable for the selected pair.
 */
export const fetchHistoricalRates = async (base: string, target: string): Promise<ChartDataPoint[]> => {
  if (base === target) return [];

  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - 30);

  const formatDate = (date: Date) => date.toISOString().split('T')[0];

  try {
    const response = await fetch(
      `${API_BASE_URL}/${formatDate(startDate)}..${formatDate(endDate)}?from=${base}&to=${target}`
    );
    
    // If the API returns 404/422 (e.g., currency not supported by Frankfurter), return empty data gracefully
    if (!response.ok) {
      // Quietly handle unsupported currencies for history
      return [];
    }

    const data: HistoricalRateResponse = await response.json();
    
    // Transform the API response into a format suitable for Recharts
    const chartData: ChartDataPoint[] = Object.entries(data.rates).map(([date, rates]) => ({
      date,
      rate: rates[target]
    }));

    return chartData;
  } catch (error) {
    console.warn("Historical data unavailable for this pair.");
    return [];
  }
};