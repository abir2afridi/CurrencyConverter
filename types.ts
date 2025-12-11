export interface Currency {
  code: string;
  name: string;
  countryCode: string; // ISO 2-letter code for flag CDN
}

export interface ExchangeRateResponse {
  amount: number;
  base: string;
  date: string;
  rates: {
    [key: string]: number;
  };
}

export interface HistoricalRateResponse {
  amount: number;
  base: string;
  start_date: string;
  end_date: string;
  rates: {
    [date: string]: {
      [currency: string]: number;
    };
  };
}

export interface ChartDataPoint {
  date: string;
  rate: number;
}
